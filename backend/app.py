from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
import os
running_in_docker = bool(os.environ.get('INSIDE_DOCKER', False))
if running_in_docker:
    host = "host.docker.internal"
else:
    host = "localhost"

app = Flask(__name__)
CORS(app)

# Configuration for PostgreSQL database
app.config['SQLALCHEMY_DATABASE_URI'] = f'postgresql://josko:diko@{host}:5432/postgres'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)


# Define the Movie model (as per the SQLAlchemy syntax)
class Movie(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(200))
    rating = db.Column(db.Float)

# Endpoint to fetch all movies
@app.route('/movies', methods=['GET'])
def get_movies():
    movies = Movie.query.all()
    return jsonify([{ 'id': movie.id, 'name': movie.name, 'rating': movie.rating } for movie in movies])

# Endpoint to add a movie
@app.route('/movies', methods=['POST'])
def add_movie():
    if not request.json or not 'name' in request.json or not 'rating' in request.json:
        return jsonify({'error': 'Name and Rating required'}), 400
    movie = Movie(name=request.json['name'], rating=request.json['rating'])
    db.session.add(movie)
    db.session.commit()
    return jsonify({'success': True}), 201

if __name__ == '__main__':
    # Initialize the database (you only need to do this once)
    with app.app_context():
        db.create_all()

    app.run(debug=True, port=5000)
