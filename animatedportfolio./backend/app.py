from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from models import db, Project
import os
from werkzeug.utils import secure_filename

app = Flask(__name__)


CORS(app, resources={r"/*": {"origins": "*"}}, supports_credentials=True)


app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///database.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db.init_app(app)

with app.app_context():
    db.create_all()

# ---- UPLOAD FOLDER ----
UPLOAD_FOLDER = "uploads"
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER



# GET ALL PROJECTS
@app.get("/projects")
def get_projects():
    projects = Project.query.all()

    result = [{
        "id": p.id,
        "title": p.title,
        "description": p.description,
        "image": f"http://127.0.0.1:5000/uploads/{p.image}" if p.image else None,
        "tech": p.tech,
    } for p in projects]

    return jsonify(result)



# ADD NEW PROJECT (Supports Image Upload)
@app.post("/projects")
def add_project():
    title = request.form.get("title")
    description = request.form.get("description")
    tech = request.form.get("tech")
    image_file = request.files.get("image")

    if not title or not description or not tech:
        return jsonify({"error": "Missing required fields"}), 400

    if not image_file:
        return jsonify({"error": "Image is required"}), 400

    # Save image
    filename = secure_filename(image_file.filename)
    filepath = os.path.join(app.config["UPLOAD_FOLDER"], filename)
    image_file.save(filepath)

    project = Project(
        title=title,
        description=description,
        image=filename,
        tech=tech,
    )

    db.session.add(project)
    db.session.commit()

    return jsonify({"message": "Project added successfully!"}), 200



# UPDATE EXISTING PROJECT
@app.put("/projects/<int:id>")
def update_project(id):
    project = Project.query.get(id)

    if not project:
        return jsonify({"error": "Project not found"}), 404

    project.title = request.form.get("title", project.title)
    project.description = request.form.get("description", project.description)
    project.tech = request.form.get("tech", project.tech)

  
    image_file = request.files.get("image")
    if image_file and image_file.filename:
        filename = secure_filename(image_file.filename)
        filepath = os.path.join(app.config["UPLOAD_FOLDER"], filename)
        image_file.save(filepath)
        project.image = filename

    db.session.commit()

    return jsonify({"message": "Project updated!"}), 200



# DELETE PROJECT
@app.delete("/projects/<int:id>")
def delete_project(id):
    project = Project.query.get(id)

    if not project:
        return jsonify({"error": "Project not found"}), 404

    db.session.delete(project)
    db.session.commit()

    return jsonify({"message": "Project deleted!"}), 200


# SERVE UPLOADED IMAGES
@app.get("/uploads/<path:filename>")
def uploaded_file(filename):
    return send_from_directory(app.config["UPLOAD_FOLDER"], filename)



# RUN SERVER
if __name__ == "__main__":
    app.run(debug=True)
