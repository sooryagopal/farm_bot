import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
import pickle
import os

# Sample fertilizer data (in real app, load from database)
fertilizer_data = {
    'rice': {'N': 120, 'P': 60, 'K': 40},
    'wheat': {'N': 100, 'P': 50, 'K': 30},
    'corn': {'N': 150, 'P': 70, 'K': 50},
    'soybean': {'N': 80, 'P': 40, 'K': 60}
}

def recommend_fertilizer(crop, soil_n, soil_p, soil_k, area):
    """
    Recommend fertilizer based on crop and soil nutrients.
    """
    if crop.lower() not in fertilizer_data:
        return {'error': f'Crop {crop} not supported'}

    required = fertilizer_data[crop.lower()]
    recommended = {
        'N': max(0, required['N'] - soil_n) * area,
        'P': max(0, required['P'] - soil_p) * area,
        'K': max(0, required['K'] - soil_k) * area
    }

    return {
        'crop': crop,
        'recommended_fertilizer': recommended,
        'area': area,
        'units': 'kg per hectare'
    }

# For ML-based recommendation (if trained model exists)
def load_fertilizer_model():
    model_path = 'ml-service/model/fertilizer_model.pkl'
    if os.path.exists(model_path):
        with open(model_path, 'rb') as f:
            return pickle.load(f)
    return None

def ml_recommend_fertilizer(crop, soil_n, soil_p, soil_k, area):
    model = load_fertilizer_model()
    if model:
        # Assume model takes features: soil_n, soil_p, soil_k, crop_encoded
        crop_encoded = hash(crop) % 100  # Simple encoding
        features = np.array([[soil_n, soil_p, soil_k, crop_encoded]])
        prediction = model.predict(features)
        return {
            'crop': crop,
            'recommended_fertilizer': {'N': prediction[0][0], 'P': prediction[0][1], 'K': prediction[0][2]},
            'area': area,
            'method': 'ML'
        }
    else:
        return recommend_fertilizer(crop, soil_n, soil_p, soil_k, area)
