from flask import Blueprint, request, jsonify
from db import get_connection

notes_bp = Blueprint("notes", __name__)

# GET ALL NOTES
@notes_bp.route("/notes", methods=["GET"])
def get_notes():
    conn = get_connection()
    cur = conn.cursor()

    cur.execute("SELECT * FROM notes ORDER BY id DESC")
    rows = cur.fetchall()

    notes = [{"id": r[0], "text": r[1]} for r in rows]

    cur.close()
    conn.close()

    return jsonify(notes)


# ADD NOTE
@notes_bp.route("/notes", methods=["POST"])
def add_note():
    data = request.json
    text = data["text"]

    conn = get_connection()
    cur = conn.cursor()

    cur.execute("INSERT INTO notes (text) VALUES (%s)", (text,))
    conn.commit()

    cur.close()
    conn.close()

    return jsonify({"message": "Note added"})


# UPDATE NOTE
@notes_bp.route("/notes/<int:id>", methods=["PUT"])
def update_note(id):
    data = request.json

    conn = get_connection()
    cur = conn.cursor()

    cur.execute(
        "UPDATE notes SET text=%s WHERE id=%s",
        (data["text"], id)
    )

    conn.commit()
    cur.close()
    conn.close()

    return jsonify({"message": "Updated"})


# DELETE NOTE
@notes_bp.route("/notes/<int:id>", methods=["DELETE"])
def delete_note(id):
    conn = get_connection()
    cur = conn.cursor()

    cur.execute("DELETE FROM notes WHERE id=%s", (id,))
    conn.commit()

    cur.close()
    conn.close()

    return jsonify({"message": "Deleted"})