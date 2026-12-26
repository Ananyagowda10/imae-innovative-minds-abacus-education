import os
import re
from flask import Flask, jsonify, request
from flask_cors import CORS
from dotenv import load_dotenv
import mysql.connector
from mysql.connector import Error

load_dotenv()

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": ["http://localhost:5173", "http://127.0.0.1:5173"]}})

def get_connection():
    return mysql.connector.connect(
        host=os.getenv("DB_HOST", "localhost"),
        port=int(os.getenv("DB_PORT", "3306")),
        user=os.getenv("DB_USER", "root"),
        password=os.getenv("DB_PASSWORD", ""),
        database=os.getenv("DB_NAME", "imae_academy"),
    )

@app.get("/api/health")
def health():
    return jsonify({"status": "ok", "service": "IMAE API"})

@app.post("/api/enquiries")
def create_enquiry():
    data = request.get_json(silent=True) or {}
    required = ["parentName", "studentName", "email", "phone", "course"]
    missing = [field for field in required if not str(data.get(field, "")).strip()]
    if missing:
        return jsonify({"message": "Please complete all required fields.", "missing": missing}), 400

    parent_name = str(data["parentName"]).strip()[:120]
    student_name = str(data["studentName"]).strip()[:120]
    email = str(data["email"]).strip()[:160]
    phone = str(data["phone"]).strip()[:25]
    course = str(data["course"]).strip()[:120]
    message = str(data.get("message", "")).strip()[:5000]

    if not re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$", email):
        return jsonify({"message": "Please enter a valid email address."}), 400
    if len(re.sub(r"\D", "", phone)) < 7:
        return jsonify({"message": "Please enter a valid phone number."}), 400

    connection = None
    cursor = None
    try:
        connection = get_connection()
        cursor = connection.cursor()
        cursor.execute(
            """INSERT INTO enquiries
               (parent_name, student_name, email, phone, course, message)
               VALUES (%s, %s, %s, %s, %s, %s)""",
            (parent_name, student_name, email, phone, course, message),
        )
        connection.commit()
        return jsonify({"message": "Thank you! Your enquiry has been submitted.", "id": cursor.lastrowid}), 201
    except Error as exc:
        app.logger.exception("Database error while saving enquiry")
        return jsonify({"message": "We could not save your enquiry. Please check the backend database connection."}), 500
    finally:
        if cursor:
            cursor.close()
        if connection and connection.is_connected():
            connection.close()

if __name__ == "__main__":
    host = os.getenv("FLASK_HOST", "127.0.0.1")
    port = int(os.getenv("FLASK_PORT", "5000"))
    debug = os.getenv("FLASK_DEBUG", "true").lower() == "true"
    app.run(host=host, port=port, debug=debug)
