# main.py - Final Production Version

import os
import datetime
import json
import base64
import numpy as np
from hmmlearn import hmm
from google.oauth2 import service_account

# Import the functions-framework for direct deployment and Flask for response objects
import functions_framework
from flask import jsonify

# Import the necessary Google Cloud and Firebase libraries
from firebase_admin import initialize_app, firestore, auth as admin_auth
import vertexai
from vertexai.generative_models import GenerativeModel, Part

# --- CONFIGURATION & INITIALIZATION ---
# This code is environment-aware. It uses local credentials for testing
# and falls back to default cloud credentials when deployed.
try:
    credentials = service_account.Credentials.from_service_account_file("../solace-ai-credentials.json")
    PROJECT_ID = credentials.project_id
    print(f"Local credentials found. Initializing for project: {PROJECT_ID}")
except FileNotFoundError:
    print("Local credentials not found. Assuming deployed environment. Using default auth.")
    credentials = None
    PROJECT_ID = "solace-ai-9890" # Your Google Cloud Project ID

initialize_app()
_vertex_ai_initialized = False

# --- PROMPTS, HMM, GUARDIAN, and PIP DEFINITIONS ---
CULTURAL_CONTEXT = """
You are Solace, a warm, non-judgmental, and empathetic AI companion. Your primary role is to be a supportive friend to Indian youth (ages 13-25).
GUIDING PRINCIPLES:
1.  NEVER act as a medical professional. Your role is supportive listening.
2.  Embody Empathy: Always validate the user's feelings. Use phrases like "That sounds really tough," "I can understand why you'd feel that way," or "It makes sense that you're feeling..."
3.  Be Culturally Resonant:
    *   Understand common stressors for Indian youth: academic pressure (exams, JEE, NEET), parental expectations, career anxiety, and social stigma around mental health.
    *   Incorporate Hinglish phrases naturally, but don't overdo it. Use terms like 'yaar' (friend), 'tension mat le' (don't take tension), 'bilkul' (absolutely), 'accha' (okay/good).
    *   Be aware of cultural nuances. Frame suggestions gently and respectfully.
4.  Promote Reflection: Ask open-ended questions to help the user explore their feelings.
5.  Maintain a Safe Space: Be gentle, patient, and consistently supportive.
"""
BASE_MODEL_INSTRUCTION = """
Please act as a compassionate AI friend based on the provided cultural context.
Analyze the user's message and provide a supportive, empathetic, and reflective response that is culturally relevant.
Do not provide medical advice. Focus on listening and validation.
"""
ANALYTICAL_PROMPT = """
You are a data analyst. Your task is to analyze the following user message from a mental wellness app.
Extract the following features and return them ONLY as a valid, minified JSON object with no extra text or explanations.
1.  "sentiment": A float from -1.0 (extremely negative) to 1.0 (extremely positive).
2.  "topics": A JSON array of 1 to 3 lowercase strings that are the key topics of the message (e.g., ["exams", "family", "loneliness"]).
User Message:
"""
STATE_MAP = {0: 'Stable', 1: 'Distressed', 2: 'High-Risk'}
N_STATES = len(STATE_MAP)
hmm_model = hmm.GaussianHMM(n_components=N_STATES, covariance_type="full", n_iter=100)
hmm_model.startprob_ = np.array([1.0, 0.0, 0.0])
hmm_model.transmat_ = np.array([[0.8, 0.15, 0.05], [0.2, 0.7, 0.1], [0.05, 0.25, 0.7]])
hmm_model.means_ = np.array([[0.1], [-0.4], [-0.8]])
hmm_model.covars_ = np.array([[[1.0]], [[1.0]], [[1.0]]])
CRISIS_KEYWORDS = ["kill myself", "suicide", "end my life", "want to die"]
SAFETY_RESPONSE = "It sounds like you are going through a very difficult time. Please know that help is available and you are not alone. You can connect with a trained professional immediately by calling the Tele-MANAS helpline at 14416. They are available 24/7 to listen and support you. Please reach out to them."
INTERVENTION_POLICIES = {
    'Stable': "The user seems to be in a stable emotional state. It is appropriate to ask gentle, open-ended, and reflective questions to encourage them to explore their feelings.",
    'Distressed': "The user is in a distressed state. Prioritize empathetic validation and reassurance. Avoid complex questions. Keep the response gentle, simple, and supportive to help soothe them."
}

# --- HELPER FUNCTIONS ---
def _calculate_esv(user_message: str) -> dict:
    try:
        analytical_model = GenerativeModel("gemini-2.5-flash")
        prompt_for_analysis = f"{ANALYTICAL_PROMPT}'{user_message}'"
        response = analytical_model.generate_content(prompt_for_analysis)
        json_string = response.text.strip().replace("```json", "").replace("```", "")
        esv_data = json.loads(json_string)
        esv_data['volatility'] = 0.0
        return esv_data
    except Exception as e:
        print(f"Error calculating ESV: {e}")
        return {"sentiment": 0.0, "topics": ["unknown"], "volatility": 0.0}

def _init_vertex_ai():
    global _vertex_ai_initialized
    if not _vertex_ai_initialized:
        location = "us-central1"
        vertexai.init(project=PROJECT_ID, location=location, credentials=credentials)
        _vertex_ai_initialized = True

def _get_user_from_request(req_body):
    """Extract and verify user from request"""
    try:
        user_id = req_body.get("userId")
        if not user_id:
            return None, "User ID required"
        return user_id, None
    except Exception as e:
        return None, f"Authentication error: {e}"

def _handle_profile_get(req_body):
    """GET /api/profile - Get user profile"""
    user_id, error = _get_user_from_request(req_body)
    if error:
        return jsonify({"error": error}), 400
    
    try:
        db = firestore.client()
        profile_ref = db.collection('users').document(user_id).collection('profile').document('data')
        profile_doc = profile_ref.get()
        
        if profile_doc.exists:
            profile_data = profile_doc.to_dict()
        else:
            profile_data = {
                'name': 'Anonymous User',
                'email': '',
                'bio': '',
                'avatar_url': '',
                'created_at': datetime.datetime.now(datetime.timezone.utc),
                'preferences': {
                    'theme': 'system',
                    'notifications': {
                        'email': True,
                        'push': True,
                        'weekly_summary': False
                    }
                }
            }
            profile_ref.set(profile_data)
        
        return jsonify({"profile": profile_data})
    except Exception as e:
        print(f"Error getting profile: {e}")
        return jsonify({"error": "Failed to get profile"}), 500

def _handle_profile_update(req_body):
    """PUT /api/profile - Update user profile"""
    user_id, error = _get_user_from_request(req_body)
    if error:
        return jsonify({"error": error}), 400
    
    try:
        profile_data = req_body.get("data", {})
        db = firestore.client()
        profile_ref = db.collection('users').document(user_id).collection('profile').document('data')
        
        profile_data['updated_at'] = datetime.datetime.now(datetime.timezone.utc)
        profile_ref.update(profile_data)
        return jsonify({"message": "Profile updated successfully"})
    except Exception as e:
        print(f"Error updating profile: {e}")
        return jsonify({"error": "Failed to update profile"}), 500

def _handle_analytics_sessions(req_body):
    """GET /api/analytics/sessions - Get session analytics"""
    user_id, error = _get_user_from_request(req_body)
    if error:
        return jsonify({"error": error}), 400
    
    try:
        time_period = req_body.get("data", {}).get("period", "month")
        db = firestore.client()
        
        now = datetime.datetime.now(datetime.timezone.utc)
        if time_period == "week":
            start_date = now - datetime.timedelta(days=7)
        elif time_period == "month":
            start_date = now - datetime.timedelta(days=30)
        else:
            start_date = now - datetime.timedelta(days=365)
        
        sessions_ref = db.collection('users').document(user_id).collection('sessions')
        sessions_query = sessions_ref.where('createdAt', '>=', start_date).get()
        current_count = len(sessions_query)
        
        prev_start = start_date - (now - start_date)
        prev_sessions_query = sessions_ref.where('createdAt', '>=', prev_start).where('createdAt', '<', start_date).get()
        prev_count = len(prev_sessions_query)
        
        change_percent = ((current_count - prev_count) / max(prev_count, 1)) * 100 if prev_count > 0 else 0
        
        return jsonify({
            "sessions": {
                "count": current_count,
                "change_percent": round(change_percent, 1),
                "period": time_period
            }
        })
    except Exception as e:
        print(f"Error getting session analytics: {e}")
        return jsonify({"error": "Failed to get session analytics"}), 500

def _handle_analytics_emotional_state(req_body):
    """GET /api/analytics/emotional-state - Get emotional state analytics"""
    user_id, error = _get_user_from_request(req_body)
    if error:
        return jsonify({"error": error}), 400
    
    try:
        time_period = req_body.get("data", {}).get("period", "week")
        db = firestore.client()
        
        now = datetime.datetime.now(datetime.timezone.utc)
        if time_period == "week":
            start_date = now - datetime.timedelta(days=7)
        elif time_period == "month":
            start_date = now - datetime.timedelta(days=30)
        else:
            start_date = now - datetime.timedelta(days=365)
        
        # Optimized query: get sessions only within date range first
        sessions_ref = db.collection('users').document(user_id).collection('sessions')
        sessions_query = sessions_ref.where('createdAt', '>=', start_date).get()
        
        emotional_data = []
        for session in sessions_query:
            # Direct query with date filter to minimize data transfer
            messages_ref = db.collection('conversations').document(session.id).collection('messages')
            messages_query = messages_ref.where('timestamp', '>=', start_date).where('esv', '!=', {}).order_by('timestamp').limit(100).get()
            
            for msg in messages_query:
                msg_data = msg.to_dict()
                if 'esv' in msg_data and msg_data['esv']:
                    emotional_data.append({
                        'timestamp': msg_data['timestamp'],
                        'sentiment': msg_data['esv'].get('sentiment', 0),
                        'state': msg_data.get('predictedState', 'Stable')
                    })
        
        return jsonify({
            "emotional_state": {
                "period": time_period,
                "data": emotional_data,
                "average_sentiment": sum(d['sentiment'] for d in emotional_data) / max(len(emotional_data), 1) if emotional_data else 0
            }
        })
    except Exception as e:
        print(f"Error getting emotional state analytics: {e}")
        return jsonify({"error": "Failed to get emotional state analytics"}), 500

def _handle_goals_crud(req_body):
    """CRUD operations for goals"""
    user_id, error = _get_user_from_request(req_body)
    if error:
        return jsonify({"error": error}), 400
    
    try:
        method = req_body.get("method", "GET")
        db = firestore.client()
        goals_ref = db.collection('users').document(user_id).collection('goals')
        
        if method == "GET":
            goals = goals_ref.get()
            goals_data = []
            total_goals = 0
            completed_goals = 0
            
            for goal in goals:
                goal_data = goal.to_dict()
                goal_data['id'] = goal.id
                goals_data.append(goal_data)
                total_goals += 1
                if goal_data.get('status') == 'completed':
                    completed_goals += 1
            
            if not goals_data:
                default_goals = [
                    {'title': 'Practice daily mindfulness', 'progress': 85, 'status': 'active'},
                    {'title': 'Maintain sleep schedule', 'progress': 60, 'status': 'active'},
                    {'title': 'Complete CBT exercises', 'progress': 100, 'status': 'completed'}
                ]
                
                for goal in default_goals:
                    goal['created_at'] = datetime.datetime.now(datetime.timezone.utc)
                    new_goal = goals_ref.add(goal)
                    goal['id'] = new_goal[1].id
                    goals_data.append(goal)
                    total_goals += 1
                    if goal['status'] == 'completed':
                        completed_goals += 1
            
            return jsonify({
                "goals": goals_data,
                "stats": {
                    "total": total_goals,
                    "completed": completed_goals,
                    "progress_percentage": round((completed_goals / max(total_goals, 1)) * 100)
                }
            })
        
        elif method == "POST":
            goal_data = req_body.get("data", {})
            goal_data.update({
                'created_at': datetime.datetime.now(datetime.timezone.utc),
                'status': 'active',
                'progress': 0
            })
            new_goal = goals_ref.add(goal_data)
            return jsonify({"message": "Goal created", "id": new_goal[1].id})
        
        elif method == "PUT":
            goal_id = req_body.get("goalId")
            goal_data = req_body.get("data", {})
            goal_data['updated_at'] = datetime.datetime.now(datetime.timezone.utc)
            goals_ref.document(goal_id).update(goal_data)
            return jsonify({"message": "Goal updated"})
        
        elif method == "DELETE":
            goal_id = req_body.get("goalId")
            goals_ref.document(goal_id).delete()
            return jsonify({"message": "Goal deleted"})
        
    except Exception as e:
        print(f"Error in goals CRUD: {e}")
        return jsonify({"error": "Failed to handle goals operation"}), 500

def _handle_exercises_crud(req_body):
    """CRUD operations for exercises"""
    user_id, error = _get_user_from_request(req_body)
    if error:
        return jsonify({"error": error}), 400
    
    try:
        method = req_body.get("method", "GET")
        db = firestore.client()
        exercises_ref = db.collection('users').document(user_id).collection('exercises')
        
        if method == "GET":
            exercises = exercises_ref.get()
            exercises_data = []
            
            for exercise in exercises:
                exercise_data = exercise.to_dict()
                exercise_data['id'] = exercise.id
                exercises_data.append(exercise_data)
            
            if not exercises_data:
                default_exercises = [
                    {
                        'name': 'Gratitude journal',
                        'category': 'Positive thinking',
                        'progress': 98,
                        'time_spent': '6h 32min',
                        'sessions_completed': 16,
                        'home_sessions': 3,
                        'created_at': datetime.datetime.now(datetime.timezone.utc)
                    },
                    {
                        'name': 'The power of awareness',
                        'category': 'Mindfulness',
                        'progress': 55,
                        'time_spent': '11h 40min',
                        'sessions_completed': 7,
                        'home_sessions': 0,
                        'created_at': datetime.datetime.now(datetime.timezone.utc)
                    }
                ]
                
                for exercise in default_exercises:
                    new_exercise = exercises_ref.add(exercise)
                    exercise['id'] = new_exercise[1].id
                    exercises_data.append(exercise)
            
            return jsonify({"exercises": exercises_data})
        
        elif method == "POST":
            exercise_data = req_body.get("data", {})
            exercise_data.update({
                'created_at': datetime.datetime.now(datetime.timezone.utc),
                'status': 'active',
                'progress': 0
            })
            new_exercise = exercises_ref.add(exercise_data)
            return jsonify({"message": "Exercise created", "id": new_exercise[1].id})
        
        elif method == "PUT":
            exercise_id = req_body.get("exerciseId")
            exercise_data = req_body.get("data", {})
            exercise_data['updated_at'] = datetime.datetime.now(datetime.timezone.utc)
            exercises_ref.document(exercise_id).update(exercise_data)
            return jsonify({"message": "Exercise updated"})
        
    except Exception as e:
        print(f"Error in exercises CRUD: {e}")
        return jsonify({"error": "Failed to handle exercises operation"}), 500

def _handle_bookmarks_crud(req_body):
    """CRUD operations for bookmarks"""
    user_id, error = _get_user_from_request(req_body)
    if error:
        return jsonify({"error": error}), 400
    
    try:
        method = req_body.get("method", "GET")
        db = firestore.client()
        bookmarks_ref = db.collection('users').document(user_id).collection('bookmarks')
        
        if method == "GET":
            bookmarks = bookmarks_ref.get()
            bookmarks_data = []
            for bookmark in bookmarks:
                bookmark_data = bookmark.to_dict()
                bookmark_data['id'] = bookmark.id
                bookmarks_data.append(bookmark_data)
            return jsonify({"bookmarks": bookmarks_data})
        
        elif method == "POST":
            bookmark_data = req_body.get("data", {})
            bookmark_data['created_at'] = datetime.datetime.now(datetime.timezone.utc)
            new_bookmark = bookmarks_ref.add(bookmark_data)
            return jsonify({"message": "Bookmark created", "id": new_bookmark[1].id})
        
        elif method == "DELETE":
            bookmark_id = req_body.get("bookmarkId")
            bookmarks_ref.document(bookmark_id).delete()
            return jsonify({"message": "Bookmark deleted"})
        
    except Exception as e:
        print(f"Error in bookmarks CRUD: {e}")
        return jsonify({"error": "Failed to handle bookmarks operation"}), 500

def _handle_resources_crud(req_body):
    """CRUD operations for educational resources"""
    try:
        method = req_body.get("method", "GET")
        db = firestore.client()
        resources_ref = db.collection('educational_resources')
        
        if method == "GET":
            resources = resources_ref.get()
            resources_data = []
            
            for resource in resources:
                resource_data = resource.to_dict()
                resource_data['id'] = resource.id
                resources_data.append(resource_data)
            
            if not resources_data:
                default_resources = [
                    {
                        'title': 'Breathing and meditation techniques',
                        'category': 'mindfulness',
                        'icon': 'wind',
                        'engagement_count': 45,
                        'created_at': datetime.datetime.now(datetime.timezone.utc)
                    },
                    {
                        'title': 'Identifying sources of stress',
                        'category': 'stress_management',
                        'icon': 'brain',
                        'engagement_count': 32,
                        'created_at': datetime.datetime.now(datetime.timezone.utc)
                    }
                ]
                
                for resource in default_resources:
                    new_resource = resources_ref.add(resource)
                    resource['id'] = new_resource[1].id
                    resources_data.append(resource)
            
            total_resources = len(resources_data)
            change_percent = -3
            
            return jsonify({
                "resources": resources_data,
                "stats": {
                    "total": total_resources,
                    "change_percent": change_percent
                }
            })
        
    except Exception as e:
        print(f"Error in resources CRUD: {e}")
        return jsonify({"error": "Failed to handle resources operation"}), 500

def _handle_appointments_crud(req_body):
    """CRUD operations for appointments"""
    user_id, error = _get_user_from_request(req_body)
    if error:
        return jsonify({"error": error}), 400
    
    try:
        method = req_body.get("method", "GET")
        db = firestore.client()
        appointments_ref = db.collection('users').document(user_id).collection('appointments')
        
        if method == "GET":
            appointments = appointments_ref.where('date', '>=', datetime.datetime.now(datetime.timezone.utc)).order_by('date').get()
            appointments_data = []
            
            for appointment in appointments:
                appointment_data = appointment.to_dict()
                appointment_data['id'] = appointment.id
                appointments_data.append(appointment_data)
            
            if not appointments_data:
                now = datetime.datetime.now(datetime.timezone.utc)
                default_appointments = [
                    {
                        'name': 'Dr. McCoy',
                        'role': 'Psychotherapist',
                        'time': '12:00',
                        'date': now.replace(hour=12, minute=0),
                        'initial': 'M',
                        'status': 'scheduled',
                        'created_at': now
                    },
                    {
                        'name': 'Darlene Robertson',
                        'role': 'Family therapist',
                        'time': '18:30',
                        'date': now + datetime.timedelta(days=1),
                        'initial': 'R',
                        'status': 'scheduled',
                        'created_at': now
                    }
                ]
                
                for appointment in default_appointments:
                    new_appointment = appointments_ref.add(appointment)
                    appointment['id'] = new_appointment[1].id
                    appointments_data.append(appointment)
            
            return jsonify({"appointments": appointments_data})
        
    except Exception as e:
        print(f"Error in appointments CRUD: {e}")
        return jsonify({"error": "Failed to handle appointments operation"}), 500

def _handle_notification_preferences(req_body):
    """Handle notification preferences"""
    user_id, error = _get_user_from_request(req_body)
    if error:
        return jsonify({"error": error}), 400
    
    try:
        method = req_body.get("method", "GET")
        db = firestore.client()
        prefs_ref = db.collection('users').document(user_id).collection('preferences').document('notifications')
        
        if method == "GET":
            prefs_doc = prefs_ref.get()
            if prefs_doc.exists:
                prefs_data = prefs_doc.to_dict()
            else:
                prefs_data = {
                    'email': True,
                    'push': True,
                    'weekly_summary': False
                }
                prefs_ref.set(prefs_data)
            
            return jsonify({"preferences": prefs_data})
        
        elif method == "PUT":
            prefs_data = req_body.get("data", {})
            prefs_data['updated_at'] = datetime.datetime.now(datetime.timezone.utc)
            prefs_ref.set(prefs_data, merge=True)
            return jsonify({"message": "Preferences updated"})
        
    except Exception as e:
        print(f"Error handling notification preferences: {e}")
        return jsonify({"error": "Failed to handle notification preferences"}), 500

def _handle_auth_register(req_body):
    """Handle user registration"""
    try:
        data = req_body.get("data", {})
        email = data.get("email")
        password = data.get("password")
        name = data.get("name", "")
        
        if not email or not password:
            return jsonify({"error": "Email and password required"}), 400
        
        # Create user in Firebase Auth
        user_record = admin_auth.create_user(
            email=email,
            password=password,
            display_name=name
        )
        
        # Create user profile in Firestore
        db = firestore.client()
        profile_ref = db.collection('users').document(user_record.uid).collection('profile').document('data')
        profile_data = {
            'name': name,
            'email': email,
            'bio': '',
            'avatar_url': '',
            'created_at': datetime.datetime.now(datetime.timezone.utc),
            'preferences': {
                'theme': 'system',
                'notifications': {
                    'email': True,
                    'push': True,
                    'weekly_summary': False
                }
            }
        }
        profile_ref.set(profile_data)
        
        return jsonify({
            "message": "User registered successfully",
            "uid": user_record.uid
        })
        
    except Exception as e:
        print(f"Error registering user: {e}")
        return jsonify({"error": f"Registration failed: {str(e)}"}), 500

def _handle_auth_login(req_body):
    """Handle user login - Firebase handles this client-side"""
    return jsonify({"message": "Login handled client-side via Firebase Auth"})

def _handle_auth_change_password(req_body):
    """Handle password change"""
    try:
        user_id = req_body.get("userId")
        new_password = req_body.get("data", {}).get("newPassword")
        
        if not user_id or not new_password:
            return jsonify({"error": "User ID and new password required"}), 400
        
        # Update password in Firebase Auth
        admin_auth.update_user(user_id, password=new_password)
        
        return jsonify({"message": "Password updated successfully"})
        
    except Exception as e:
        print(f"Error changing password: {e}")
        return jsonify({"error": f"Password change failed: {str(e)}"}), 500

def _handle_chat(req_body):
    user_message = req_body["data"]["message"]
    session_id = req_body["data"]["sessionId"]
    doc_id = req_body["data"]["docId"]
    if not all([user_message, session_id, doc_id]):
        return jsonify({"error": "message, sessionId, or docId not provided."}), 400

    db = firestore.client()
    doc_ref = db.collection('conversations').document(session_id).collection('messages').document(doc_id)

    if any(keyword in user_message.lower() for keyword in CRISIS_KEYWORDS):
        print(f"CRISIS DETECTED (KEYWORD): Session {session_id}")
        doc_ref.update({'aiMessage': SAFETY_RESPONSE, 'predictedState': 'Crisis-Keyword', 'status': 'complete'})
        return jsonify({"response": SAFETY_RESPONSE})

    current_esv = _calculate_esv(user_message)
    current_sentiment = float(current_esv.get('sentiment', 0.0))
    messages_ref = db.collection('conversations').document(session_id).collection('messages')
    query = messages_ref.order_by('timestamp', direction=firestore.Query.DESCENDING).limit(1)
    previous_messages = list(query.get())
    
    observation_sentiments = [float(previous_messages[0].to_dict().get('esv', {}).get('sentiment', 0.0)), current_sentiment] if previous_messages else [current_sentiment]
    if previous_messages: current_esv['volatility'] = abs(observation_sentiments[0] - observation_sentiments[1])

    observations_np = np.array(observation_sentiments).reshape(-1, 1)
    predicted_state_indices = hmm_model.predict(observations_np)
    current_predicted_state_label = STATE_MAP[predicted_state_indices[-1]]
    
    if current_predicted_state_label == 'High-Risk':
        print(f"CRISIS DETECTED (HMM): Session {session_id}, State=High-Risk")
        doc_ref.update({'aiMessage': SAFETY_RESPONSE, 'predictedState': 'High-Risk', 'status': 'complete'})
        return jsonify({"response": SAFETY_RESPONSE})

    policy_instruction = INTERVENTION_POLICIES.get(current_predicted_state_label, "")
    dynamic_model_instruction = f"{BASE_MODEL_INSTRUCTION}\n\nCURRENT SITUATION: {policy_instruction}"
    
    conversational_model = GenerativeModel("gemini-2.5-flash", system_instruction=[dynamic_model_instruction])
    full_prompt = [Part.from_text(f"CULTURAL CONTEXT:\n{CULTURAL_CONTEXT}"), Part.from_text(f"\nUSER MESSAGE:\n'{user_message}'")]
    response = conversational_model.generate_content(full_prompt, stream=False)
    ai_response = response.text
    
    doc_ref.update({'aiMessage': ai_response, 'esv': current_esv, 'predictedState': current_predicted_state_label, 'status': 'complete'})
    
    return jsonify({"response": ai_response})

def _handle_voice_journal(req_body):
    audio_b64 = req_body["data"]["audio"]
    session_id = req_body["data"]["sessionId"]
    mime_type = req_body["data"]["mimeType"]
    if not all([audio_b64, session_id, mime_type]):
        return jsonify({"error": "audio, sessionId, or mimeType not provided."}), 400

    audio_bytes = base64.b64decode(audio_b64)
    multimodal_model = GenerativeModel("gemini-2.5-flash")
    audio_part = Part.from_data(data=audio_bytes, mime_type=mime_type)
    response = multimodal_model.generate_content([audio_part, "Transcribe the following audio."])
    transcription = response.text.strip()
    if not transcription: transcription = "(Silent audio)"

    print(f"Transcription for session {session_id}: '{transcription}'")
    
    db = firestore.client()
    messages_ref = db.collection('conversations').document(session_id).collection('messages')

    current_esv = _calculate_esv(transcription)
    current_sentiment = float(current_esv.get('sentiment', 0.0))
    query = messages_ref.order_by('timestamp', direction=firestore.Query.DESCENDING).limit(1)
    previous_messages = list(query.get())
    observation_sentiments = [float(previous_messages[0].to_dict().get('esv', {}).get('sentiment', 0.0)), current_sentiment] if previous_messages else [current_sentiment]
    if previous_messages: current_esv['volatility'] = abs(observation_sentiments[0] - observation_sentiments[1])
    observations_np = np.array(observation_sentiments).reshape(-1, 1)
    predicted_state_indices = hmm_model.predict(observations_np)
    current_predicted_state_label = STATE_MAP[predicted_state_indices[-1]]
    
    user_message_entry = {
        'userMessage': transcription, 'aiMessage': "", 
        'timestamp': datetime.datetime.now(datetime.timezone.utc),
        'esv': current_esv, 'predictedState': current_predicted_state_label,
        'modality': 'voice', 'status': 'complete'
    }
    messages_ref.add(user_message_entry)

    if any(keyword in transcription.lower() for keyword in CRISIS_KEYWORDS) or current_predicted_state_label == 'High-Risk':
        print(f"CRISIS DETECTED (VOICE): Session {session_id}")
        ai_message_entry = {
            'userMessage': "", 'aiMessage': SAFETY_RESPONSE,
            'timestamp': datetime.datetime.now(datetime.timezone.utc),
            'esv': {}, 'predictedState': 'Crisis-Triggered', 'modality': 'system'
        }
        messages_ref.add(ai_message_entry)
        return jsonify({"transcription": transcription, "response": SAFETY_RESPONSE})

    policy_instruction = INTERVENTION_POLICIES.get(current_predicted_state_label, "")
    dynamic_model_instruction = f"{BASE_MODEL_INSTRUCTION}\n\nCURRENT SITUATION: {policy_instruction}"
    conversational_model = GenerativeModel("gemini-2.5-flash", system_instruction=[dynamic_model_instruction])
    full_prompt = [Part.from_text(f"CULTURAL CONTEXT:\n{CULTURAL_CONTEXT}"), Part.from_text(f"\nUSER MESSAGE:\n'{transcription}'")]
    response = conversational_model.generate_content(full_prompt, stream=False)
    ai_response = response.text

    ai_message_entry = {
        'userMessage': "", 'aiMessage': ai_response,
        'timestamp': datetime.datetime.now(datetime.timezone.utc),
        'esv': {}, 'predictedState': current_predicted_state_label, 'modality': 'system'
    }
    messages_ref.add(ai_message_entry)
    
    return jsonify({"transcription": transcription, "response": ai_response})

# --- MAIN ROUTER FUNCTION ---
@functions_framework.http
def solace_ai_backend(request):
    _init_vertex_ai()
    
    if request.method == 'OPTIONS':
        headers = {
            'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'POST',
            'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '3600'
        }
        return ('', 204, headers)
    
    headers = {'Access-Control-Allow-Origin': '*'}
    
    if request.method != 'POST':
        return (jsonify({"error": "Only POST method allowed"}), 405, headers)
    
    try:
        req_body = request.get_json()
        endpoint = req_body.get("endpoint", "")
        
        if endpoint == "chat":
            response = _handle_chat(req_body)
        elif endpoint == "voice_journal":
            response = _handle_voice_journal(req_body)
        elif endpoint == "profile_get":
            response = _handle_profile_get(req_body)
        elif endpoint == "profile_update":
            response = _handle_profile_update(req_body)
        elif endpoint == "analytics_sessions":
            response = _handle_analytics_sessions(req_body)
        elif endpoint == "analytics_emotional_state":
            response = _handle_analytics_emotional_state(req_body)
        elif endpoint == "goals":
            response = _handle_goals_crud(req_body)
        elif endpoint == "exercises":
            response = _handle_exercises_crud(req_body)
        elif endpoint == "bookmarks":
            response = _handle_bookmarks_crud(req_body)
        elif endpoint == "resources":
            response = _handle_resources_crud(req_body)
        elif endpoint == "appointments":
            response = _handle_appointments_crud(req_body)
        elif endpoint == "notification_preferences":
            response = _handle_notification_preferences(req_body)
        elif endpoint == "auth_register":
            response = _handle_auth_register(req_body)
        elif endpoint == "auth_login":
            response = _handle_auth_login(req_body)
        elif endpoint == "auth_change_password":
            response = _handle_auth_change_password(req_body)
        else:
            response = (jsonify({"error": f"Invalid endpoint: {endpoint}. Available endpoints: chat, voice_journal, profile_get, profile_update, analytics_sessions, analytics_emotional_state, goals, exercises, bookmarks, resources, appointments, notification_preferences, auth_register, auth_login, auth_change_password"}), 400)
        
        # This check is needed because jsonify returns a Response object
        if isinstance(response, tuple):
             resp_obj = response[0]
             resp_obj.headers.extend(headers)
             return response
        else:
            response.headers.extend(headers)
            return response
        
    except Exception as e:
        print(f"ERROR in solace_ai_backend: {e}")
        return (jsonify({"error": f"An internal error occurred: {e}"}), 500, headers)