
from flask import Flask, request, jsonify

app = Flask(__name__)


@app.route("/submit", methods=["POST"])
def submit_form():

    # Receive data sent by the frontend
    data = request.get_json()

    # Extract form details
    name = data.get("name")
    email = data.get("email")
    message = data.get("message")

    # Validate the submitted data
    if not name or not email or not message:
        return jsonify({
            "error": "All fields are required"
        }), 400

    # Process the submitted data
    print("Form submitted successfully!")
    print("Name:", name)
    print("Email:", email)
    print("Message:", message)

    return jsonify({
        "message": "Data submitted successfully",
        "submitted_data": {
            "name": name,
            "email": email,
            "message": message
        }
    }), 200


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
