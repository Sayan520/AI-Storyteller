import google.generativeai as genai
from config import GEMINI_API_KEY, MODEL_NAME, DEFAULT_TEMPERATURE, DEFAULT_MAX_TOKENS

# Configure Gemini client
genai.configure(api_key=GEMINI_API_KEY)
model = genai.GenerativeModel(MODEL_NAME)

# generate story prompt
def generate_story_from_prompt(prompt: str, temperature=DEFAULT_TEMPERATURE, max_tokens=DEFAULT_MAX_TOKENS):
    """
    Generates a creative story from the given prompt using Gemini 2.5 Flash.
    """
    try:
        response = model.generate_content(
            contents=f"Please write a creative story based on this prompt: {prompt}",
            generation_config={
                "temperature": temperature,
                "max_output_tokens": max_tokens,
            },
        )

        # Extract text safely
        story = response.text.strip() if response and hasattr(response, "text") else None

        if not story:
            raise ValueError("Empty response received from Gemini.")

        return {"success": True, "story": story}

    except Exception as e:
        return {"success": False, "error": str(e)}
