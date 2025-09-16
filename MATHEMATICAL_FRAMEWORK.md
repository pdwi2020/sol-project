MATHEMATICAL_FRAMEWORK.md
# Quantitative Methodology: A Stochastic Modeling Approach to Proactive Mental Wellness

**Author:** [Your Name]

## Abstract

This document outlines the quantitative framework developed for Solace.ai, a mental wellness application. The core innovation lies in moving beyond a reactive conversational agent to a proactive system that models the user's emotional state as a stochastic process. By representing user interactions as a time-series of multi-featured vectors and analyzing this sequence with a Hidden Markov Model (HMM), the system can probabilistically infer the user's unobservable mental state. This allows for early detection of negative emotional trends and enables a data-driven, Personalized Intervention Policy (PIP) to guide the AI's conversational strategy, optimizing for a positive emotional trajectory.

---

### 1. The Emotional State Vector (ESV)

To apply mathematical analysis, unstructured user text must be transformed into a structured, quantitative format. We define the Emotional State Vector, **S<sub>t</sub>**, as the representation of a user's state at time *t* (a single message).

**S<sub>t</sub> = [ s, v, T ]**

Where:
-   **s ∈ [-1.0, 1.0]: Sentiment Score.** A continuous variable representing the emotional valence of the message. This is the primary observable feature for our stochastic model. It is extracted using a prompted `gemini-2.5-flash` model.
-   **T = {t<sub>1</sub>, t<sub>2</sub>, ...}: Topic Set.** A discrete set of 1-3 keywords summarizing the core topics of the message (e.g., `{"exams", "family"}`). Also extracted via Gemini.
-   **v ≥ 0: Volatility.** A measure of the magnitude of emotional change, calculated as:
    **v<sub>t</sub> = |s<sub>t</sub> - s<sub>t-1</sub>|**

### 2. The Stochastic Trajectory Model: A Hidden Markov Model (HMM)

A user's true mental state is unobservable. We can only observe the messages they send. This is a perfect use case for a Hidden Markov Model. The HMM allows us to infer the most likely sequence of hidden states given a sequence of observations.

#### 2.1 Model Definition

We use a **GaussianHMM** as our observable feature (sentiment) is continuous.

-   **Hidden States (Z):** We define three unobservable states:
    -   **z<sub>0</sub>: Stable**
    -   **z<sub>1</sub>: Distressed**
    -   **z<sub>2</sub>: High-Risk**

-   **Observations (X):** The sequence of sentiment scores extracted from user messages: `X = (s_1, s_2, ..., s_t)`.

#### 2.2 Heuristic Model Parameters

For this prototype, we define a heuristic HMM based on domain knowledge of mental health dynamics.

-   **Start Probabilities (π):** We assume a user always begins an interaction in a 'Stable' state.
    \`\`\`
    π = [1.0, 0.0, 0.0]
    \`\`\`

-   **Transition Matrix (A):** The probability of transitioning from state *i* to state *j*. We designed this matrix to model "emotional inertia" or "stickiness".

| From \ To | Stable (z<sub>0</sub>) | Distressed (z<sub>1</sub>) | High-Risk (z<sub>2</sub>) |
| :---------- | :----------: | :----------: | :----------: |
| **Stable**  |     0.80     |     0.15     |     0.05     |
| **Distressed**|     0.20     |     0.70     |     0.10     |
| **High-Risk**|     0.05     |     0.25     |     0.70     |

-   **Emission Probabilities (B):** The probability of observing a sentiment score *s* given a hidden state *z*. For a GaussianHMM, this is defined by the mean (μ) and covariance (Σ) of the Gaussian distribution for each state.

| State      | Mean (μ) of Sentiment | Covariance (Σ) |
| :--------- | :---------------------: | :--------------: |
| **Stable** |          0.1            |      [[1.0]]       |
| **Distressed**|         -0.4            |      [[1.0]]       |
| **High-Risk**|         -0.8            |      [[1.0]]       |

#### 2.3 Application: Proactive Crisis Detection

After each new message, the backend feeds the entire sequence of sentiment scores for that session into the HMM's `predict()` method. This calculates the most likely sequence of hidden states. If the final predicted state is `High-Risk`, the **Guardian Protocol 2.0** is triggered, bypassing the generative AI and providing the user with immediate, safe helpline information.

### 3. The Personalized Intervention Policy (PIP)

The final piece of the quantitative core is to make the AI's responses adaptive. The PIP is a heuristic policy, **Π(z<sub>t</sub>)**, that modifies the AI's core instruction based on the predicted hidden state.

-   **If z<sub>t</sub> = Stable:** The policy adds an instruction to the prompt: *"The user seems to be in a stable emotional state. It is appropriate to ask gentle, open-ended, and reflective questions to encourage them to explore their feelings."*
-   **If z<sub>t</sub> = Distressed:** The policy adds: *"The user is in a distressed state. Prioritize empathetic validation and reassurance. Avoid complex questions. Keep the response gentle, simple, and supportive to help soothe them."*

This allows the AI to shift its conversational strategy from "therapist" to "soothing friend" based on the real-time mathematical analysis of the user's emotional state.
---
