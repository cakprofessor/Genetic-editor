from flask import Blueprint, request, jsonify
import jwt
import datetime

auth_bp = Blueprint('auth', __name__)
JWT_SECRET = "your-secret-key"

users = {}

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    users[data['email']] = data['password']
    return jsonify({"message": "User registered"}), 201

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    if users.get(data['email']) == data['password']:
        token = jwt.encode({
            'user': data['email'],
            'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=1)
        }, JWT_SECRET, algorithm="HS256")
        return jsonify({'token': token})
    return jsonify({'error': 'Invalid credentials'}), 401
