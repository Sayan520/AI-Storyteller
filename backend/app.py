from flask_cors import CORS 
from flask import Flask, jsonify
from controller.story_controller import generate_story

# Configure Flask app
app = Flask(__name__)
CORS(app)

# Default route 
@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({"status": "ok"}), 200

# Generate story route
@app.route('/generate-story', methods=['POST'])
def story_controller():
    return generate_story()

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
