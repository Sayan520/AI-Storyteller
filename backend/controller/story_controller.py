import logging
from flask import Flask, request, jsonify
from gemini_service import generate_story_from_prompt

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Generate story 
def generate_story():
    data = request.get_json(force=True)
    prompt = data.get("prompt", "")
    temperature = data.get("temperature")
    max_tokens = data.get("max_tokens")

    if not prompt:
        return jsonify({"error": "Prompt is required"}), 400

    result = generate_story_from_prompt(prompt, temperature, max_tokens)

    if not result["success"]:
        logger.error(f"Gemini API Error: {result['error']}")
        return jsonify({"error": "Failed to generate story", "details": result["error"]}), 500

    return jsonify({"story": result["story"]})