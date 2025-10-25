from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager
import os
from werkzeug.utils import secure_filename
from services.fertilizer_api import ml_recommend_fertilizer
from services.yield_api import predict_yield, train_yield_model, train_price_model
from services.chat_api import process_chat_message
from services.auth_api import register_user, login_user, get_current_user
from services.weather_api import weather_bp
from settings import *

app = Flask(__name__)
app.config['JWT_SECRET_KEY'] = JWT_SECRET_KEY
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = JWT_ACCESS_TOKEN_EXPIRES
jwt = JWTManager(app)

# Register blueprints
app.register_blueprint(weather_bp, url_prefix='/api')

# Enable CORS for all routes
CORS(app)

# Additional CORS configuration
CORS(app, resources={
    r"/api/*": {
        "origins": CORS_ORIGINS,
        "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        "allow_headers": ["Content-Type", "Authorization", "Accept"],
        "supports_credentials": True,
        "expose_headers": ["Content-Type", "Authorization"],
        "max_age": 600
    }
})

UPLOAD_FOLDER = 'uploads'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

@app.route('/api/register', methods=['POST'])
def register():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')
    role = data.get('role')  # 'farmer' or 'admin'
    name = data.get('name')
    phone = data.get('phone')

    if not email or not password or not role:
        return jsonify({'error': 'Missing required fields'}), 400

    result = register_user(email, password, role, name, phone)
    return jsonify(result)

@app.route('/api/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return jsonify({'error': 'Missing required fields'}), 400

    result = login_user(email, password)
    return jsonify(result)

@app.route('/api/user', methods=['GET'])
def user():
    result = get_current_user()
    return jsonify(result)

@app.route('/api/chat', methods=['POST'])
def chat():
    data = request.get_json()
    message = data.get('message', '')
    response = process_chat_message(message)
    return jsonify({'response': response})

@app.route('/api/fertilizer-recommend', methods=['POST'])
def fertilizer_recommend():
    data = request.get_json()
    crop = data.get('crop')
    soil_n = data.get('soil_n')
    soil_p = data.get('soil_p')
    soil_k = data.get('soil_k')
    area = data.get('area', 1)

    if not all([crop, soil_n, soil_p, soil_k]):
        return jsonify({'error': 'Missing required fields'}), 400

    result = ml_recommend_fertilizer(crop, soil_n, soil_p, soil_k, area)
    return jsonify(result)

@app.route('/api/yield-predict', methods=['POST'])
def yield_predict():
    data = request.get_json()
    crop = data.get('crop')
    soil = data.get('soil')

    if not crop or not soil:
        return jsonify({'error': 'Missing crop or soil data'}), 400

    result = predict_yield(crop, soil)
    return jsonify(result)

@app.route('/api/train-yield-model', methods=['POST'])
def train_yield():
    if 'file' not in request.files:
        return jsonify({'error': 'No file provided'}), 400

    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No file selected'}), 400

    filename = secure_filename(file.filename)
    filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
    file.save(filepath)

    try:
        result = train_yield_model(filepath)
        return jsonify(result)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/train-price-model', methods=['POST'])
def train_price():
    if 'file' not in request.files:
        return jsonify({'error': 'No file provided'}), 400

    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No file selected'}), 400

    filename = secure_filename(file.filename)
    filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
    file.save(filepath)

    try:
        result = train_price_model(filepath)
        return jsonify(result)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.errorhandler(Exception)
def handle_error(error):
    message = str(error)
    status_code = 500
    if hasattr(error, 'code'):
        status_code = error.code
    return jsonify({'error': message}), status_code

if __name__ == '__main__':
    print("Please use server.py to run the application")
