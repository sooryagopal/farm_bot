import bcrypt
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from pymongo import MongoClient
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from settings import MONGO_URI, DB_NAME
import datetime

client = MongoClient(MONGO_URI)
db = client[DB_NAME]

def hash_password(password):
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())

def check_password(password, hashed):
    return bcrypt.checkpw(password.encode('utf-8'), hashed)

def register_user(email, password, role, name=None, phone=None):
    """
    Register a new user (farmer or admin)
    """
    if db.users.find_one({'email': email}):
        return {'error': 'User already exists'}

    hashed_password = hash_password(password)
    user = {
        'email': email,
        'password': hashed_password,
        'role': role,  # 'farmer' or 'admin'
        'name': name,
        'phone': phone,
        'created_at': datetime.datetime.utcnow()
    }

    db.users.insert_one(user)
    return {'message': 'User registered successfully'}

def login_user(email, password):
    """
    Login user and return JWT token
    """
    user = db.users.find_one({'email': email})
    if not user or not check_password(password, user['password']):
        return {'error': 'Invalid credentials'}

    identity = {
        'email': user['email'],
        'role': user['role'],
        'name': user.get('name')
    }
    access_token = create_access_token(identity=identity)
    return {
        'access_token': access_token,
        'user': {
            'email': user['email'],
            'role': user['role'],
            'name': user.get('name')
        }
    }

@jwt_required()
def get_current_user():
    """
    Get current user info
    """
    current_user = get_jwt_identity()
    user = db.users.find_one({'email': current_user['email']})
    if user:
        user['_id'] = str(user['_id'])
        del user['password']  # Don't return password
        return user
    return {'error': 'User not found'}, 401
