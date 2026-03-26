from flask import Flask, jsonify
from flask_cors import CORS
import requests
import logging
import os
from dotenv import load_dotenv
from detection_logic import get_running_processes

# Load configurations from root .env file
load_dotenv(dotenv_path="../.env")

# Configure basic logging
logging.basicConfig(level=logging.INFO)

# Initialize the Flask application
app = Flask(__name__)
CORS(app)

# The URL of your running Java analysis service
JAVA_ANALYSIS_URL = os.environ.get("JAVA_ANALYSIS_URL", "http://127.0.0.1:8081/api/v1/analyze")

# Global Error Handler
@app.errorhandler(Exception)
def handle_exception(e):
    logging.error(f"Global Error Handler caught: {e}")
    return jsonify({
        "error": "Internal Server Error",
        "message": str(e)
    }), 500

@app.route('/api/scan', methods=['POST'])
def scan_system():
    """
    The main API endpoint that gathers data and forwards it to the Java service.
    """
    logging.info("Received scan request...")
    processes = get_running_processes()
    logging.info(f"Collected extended data for {len(processes)} processes.")

    try:
        # --- START OF THE FIX ---
        # Define a dictionary to bypass any system-level proxies.
        proxies = {
          "http": None,
          "https": None,
        }
        # --- END OF THE FIX ---

        logging.info("Sending extended data to Java analysis service (bypassing proxy)...")

        # Add the 'proxies=proxies' argument to the request call
        response_from_java = requests.post(
            JAVA_ANALYSIS_URL, 
            json=processes, 
            timeout=60, 
            proxies=proxies
        )

        response_from_java.raise_for_status() 

        logging.info("Received analysis from Java. Forwarding JSON response.")
        return jsonify(response_from_java.json())

    except requests.exceptions.Timeout:
        logging.error("Java service took too long to respond (timeout).")
        return jsonify({"error": "Analysis service timed out (took > 60s)"}), 504
    except requests.exceptions.RequestException as e:
        logging.error(f"Could not connect to Java service: {e}")
        return jsonify({"error": "Analysis service is unavailable"}), 503
    except Exception as e:
        logging.error(f"An unexpected error occurred: {e}")
        return jsonify({"error": "An internal error occurred in the Python agent"}), 500
if __name__ == '__main__':
    app.run(port=5000, debug=True)