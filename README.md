# Solace.ai - A Proactive AI Mental Wellness Companion

**Live Demo:** [Link to your Firebase Hosting URL]  
**Video Demo:** [Link to your 3-minute YouTube/Vimeo video]

---

## 🚀 Vision

Solace.ai is an intelligent, culturally-aware mental wellness companion designed to provide a safe, anonymous, and proactive support system for Indian youth. Moving beyond a simple reactive chatbot, Solace.ai leverages a sophisticated quantitative backend to model a user's emotional trajectory, enabling personalized interactions and early detection of potential crisis states.

This project was developed as a full-stack application, integrating a **Next.js frontend** with a powerful, serverless **Python backend** running on Google Cloud.

## ✨ Key Features

*   **🧠 Empathetic, Culturally-Aware Chat:** An AI companion trained on the nuances of Indian youth culture, capable of understanding Hinglish and common stressors like academic pressure and family expectations.
*   **🗣️ Multimodal Voice Journal:** Allows users to express themselves naturally by speaking. The audio is transcribed and analyzed by the same powerful quantitative engine.
*   **🛡️ Proactive Guardian Protocol:** A multi-layered safety system. It uses a keyword failsafe for explicit language and, more importantly, a **Hidden Markov Model (HMM)** to probabilistically detect when a user's emotional state is trending towards a high-risk zone, triggering a safety intervention.
*   **📈 Quantitative Emotional Analysis:** Every interaction is converted into an **Emotional State Vector (ESV)**, creating a time-series of the user's emotional state.
*   **🤖 Personalized Intervention Policy (PIP):** The AI dynamically adapts its conversational strategy (e.g., empathetic validation vs. reflective questioning) based on the user's predicted emotional state from the HMM.
*   **🎨 Sleek, Glassmorphism UI:** A modern, calming, and fluid interface built with Next.js, Tailwind CSS, and Framer Motion, featuring light and dark modes.

## 🏛️ System Architecture

The application is built on a scalable, four-tier serverless architecture.

![Architecture Diagram](https://i.imgur.com/your-diagram-link.png) <!-- It is highly recommended to create a diagram and upload it -->

*   **Frontend:** A responsive web application built with **Next.js (React)** and styled with **Tailwind CSS**.
*   **Backend Logic:** A serverless application written in **Python** using **Flask**, deployed as a Google Cloud Function. It handles API routing and business logic.
*   **AI Core:** Leverages Google's **Gemini 2.5 Flash** model via the Vertex AI SDK for conversational AI, transcription, and feature extraction.
*   **Quantitative Engine:** The core innovation, written in Python with **NumPy** and **scikit-learn/hmmlearn**. It performs all the mathematical modeling (ESV, HMM).
*   **Database:** **Cloud Firestore** is used for real-time conversation storage and to persist the time-series data for the quantitative models.
*   **Authentication:** **Firebase Authentication** (Anonymous Sign-In) provides secure, anonymous session management.

## 🛠️ How to Run Locally

1.  **Clone the repository:**
    ```bash
    git clone [your-repo-url]
    cd solace-ai
    ```
2.  **Setup Backend:**
    *   Navigate to the `functions` directory.
    *   Create and activate a Python virtual environment: `python3 -m venv venv && source venv/bin/activate`.
    *   Install dependencies: `pip install -r requirements.txt`.
    *   Place your Google Cloud service account JSON key in the project root as `solace-ai-credentials.json`.
    *   Run the local server: `functions-framework --source=main.py --target=solace_ai_backend --debug`.

3.  **Setup Frontend:**
    *   Navigate to the frontend project root.
    *   Create a `.env.local` file and populate it with your Firebase config keys and the backend URL (`http://127.0.0.1:8080`).
    *   Install dependencies: `bun install`.
    *   Run the development server: `bun run dev`.

---
