import os
from dotenv import load_dotenv

load_dotenv()

# Flask settings
DEBUG = os.getenv('DEBUG', 'True').lower() == 'true'
SECRET_KEY = os.getenv('SECRET_KEY', 'your-secret-key')
JWT_SECRET_KEY = os.getenv('JWT_SECRET_KEY', 'your-jwt-secret-key')
JWT_ACCESS_TOKEN_EXPIRES = 24 * 60 * 60  # 24 hours in seconds

# API Keys
GEMINI_API_KEY = os.getenv('GEMINI_API_KEY', 'your-gemini-key')
WEATHER_API_KEY = os.getenv('WEATHER_API_KEY', 'your-weather-api-key')

# ML Model paths
YIELD_MODEL_PATH = 'ml-service/model/yield_predictor.pkl'
PRICE_MODEL_PATH = 'ml-service/model/price_predictor.pkl'

# MongoDB settings
MONGO_URI = os.getenv('MONGO_URI', 'mongodb://localhost:27017/farmer_voice_bot')
DB_NAME = os.getenv('DB_NAME', 'farmer_voice_bot')

# CORS settings
CORS_ORIGINS = ['http://localhost:3000', 'http://localhost:3001']
