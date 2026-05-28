from flask import Flask, request, jsonify
from flask_cors import CORS
import psycopg2
import jwt
import bcrypt
import datetime
import functools
import os
from dotenv import load_dotenv


# LOAD ENV VARIABLES

load_dotenv()

SECRET_KEY = os.getenv("SECRET_KEY")

app = Flask(__name__)
CORS(app)


# DB CONNECTION (SAFE)

def get_connection():
    return psycopg2.connect(
        host=os.getenv("DB_HOST"),
        database=os.getenv("DB_NAME"),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD")
    )


# TOKEN MIDDLEWARE

def token_required(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        auth_header = request.headers.get("Authorization")

        if not auth_header:
            return jsonify({"error": "Token missing"}), 401

        # Support: "Bearer <token>" OR "<token>"
        if auth_header.startswith("Bearer "):
            token = auth_header.split(" ")[1]
        else:
            token = auth_header

        try:
            decoded = jwt.decode(
                token,
                SECRET_KEY,
                algorithms=["HS256"]
            )
            request.user = decoded

        except jwt.ExpiredSignatureError:
            return jsonify({"error": "Token expired"}), 401
        except jwt.InvalidTokenError:
            return jsonify({"error": "Invalid token"}), 401

        return func(*args, **kwargs)

    return wrapper


# HOME

@app.route("/")
def home():
    return "Backend running OK"

# SIGNUP
@app.route("/signup", methods=["POST"])
def signup():
    data = request.json

    username = data["username"]
    password = data["password"]

    hashed = bcrypt.hashpw(password.encode(), bcrypt.gensalt())

    conn = get_connection()
    cur = conn.cursor()

    try:
        cur.execute(
            "INSERT INTO users (username, password) VALUES (%s, %s)",
            (username, hashed)
        )
        conn.commit()

    except Exception as e:
        conn.rollback()
        return jsonify({"error": str(e)}), 400

    finally:
        cur.close()
        conn.close()

    return jsonify({"message": "User created"})


# LOGIN

@app.route("/login", methods=["POST"])
def login():
    data = request.json

    username = data["username"]
    password = data["password"]

    conn = get_connection()
    cur = conn.cursor()

    cur.execute(
        "SELECT id, password FROM users WHERE username=%s",
        (username,)
    )

    user = cur.fetchone()

    cur.close()
    conn.close()

    if not user:
        return jsonify({"error": "User not found"}), 404

    user_id, hashed_password = user

    if isinstance(hashed_password, memoryview):
        hashed_password = hashed_password.tobytes()

    if not bcrypt.checkpw(password.encode(), hashed_password):
        return jsonify({"error": "Wrong password"}), 401

    token = jwt.encode(
        {
            "user_id": user_id,
            "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=2)
        },
        SECRET_KEY,
        algorithm="HS256"
    )

    return jsonify({"token": token})


# NOTES 

@app.route("/notes", methods=["GET"])
@token_required
def get_notes():
    user_id = request.user["user_id"]

    conn = get_connection()
    cur = conn.cursor()

    cur.execute(
        "SELECT id, text FROM notes WHERE user_id=%s ORDER BY id DESC",
        (user_id,)
    )
    rows = cur.fetchall()

    cur.close()
    conn.close()

    return jsonify([{"id": r[0], "text": r[1]} for r in rows])


@app.route("/notes", methods=["POST"])
@token_required
def add_note():
    user_id = request.user["user_id"]
    data = request.json

    conn = get_connection()
    cur = conn.cursor()

    cur.execute(
        "INSERT INTO notes (text, user_id) VALUES (%s, %s)",
        (data["text"], user_id)
    )

    conn.commit()
    cur.close()
    conn.close()

    return jsonify({"message": "Note added"})


@app.route("/notes/<int:id>", methods=["PUT"])
@token_required
def update_note(id):
    user_id = request.user["user_id"]
    data = request.json

    conn = get_connection()
    cur = conn.cursor()

    cur.execute(
        "UPDATE notes SET text=%s WHERE id=%s AND user_id=%s",
        (data["text"], id, user_id)
    )

    conn.commit()
    cur.close()
    conn.close()

    return jsonify({"message": "Note updated"})


@app.route("/notes/<int:id>", methods=["DELETE"])
@token_required
def delete_note(id):
    user_id = request.user["user_id"]

    conn = get_connection()
    cur = conn.cursor()

    cur.execute(
        "DELETE FROM notes WHERE id=%s AND user_id=%s",
        (id, user_id)
    )

    conn.commit()
    cur.close()
    conn.close()

    return jsonify({"message": "Note deleted"})


# RUN SERVER

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)