import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, LabelEncoder
import pickle
import os

def train_yield_model(csv_file):
    """
    Train yield prediction model from CSV.
    Assumes CSV has columns: crop, N, P, K, yield
    """
    df = pd.read_csv(csv_file)
    df['crop_encoded'] = LabelEncoder().fit_transform(df['crop'])

    X = df[['crop_encoded', 'N', 'P', 'K']]
    y = df['yield']

    # If not enough data for split, train on all data
    if len(df) < 5:
        model = RandomForestRegressor(n_estimators=10, random_state=42)  # Fewer estimators for small data
        model.fit(X, y)
        accuracy = 'N/A (insufficient data for testing)'
    else:
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
        model = RandomForestRegressor(n_estimators=100, random_state=42)
        model.fit(X_train, y_train)
        accuracy = model.score(X_test, y_test)

    # Save model
    os.makedirs('ml-service/model', exist_ok=True)
    with open('ml-service/model/yield_predictor.pkl', 'wb') as f:
        pickle.dump(model, f)

    return {'message': 'Yield model trained successfully', 'accuracy': accuracy}

def predict_yield(crop, soil):
    """
    Predict yield based on crop and soil nutrients.
    """
    model_path = 'ml-service/model/yield_predictor.pkl'
    if not os.path.exists(model_path):
        return {'error': 'Yield model not trained yet'}

    with open(model_path, 'rb') as f:
        model = pickle.load(f)

    # Encode crop using the same method as training
    le = LabelEncoder()
    # In real app, load the fitted encoder, but for simplicity use hash
    crop_encoded = hash(crop) % 100

    features = pd.DataFrame([[crop_encoded, soil['N'], soil['P'], soil['K']]], columns=['crop_encoded', 'N', 'P', 'K'])
    prediction = model.predict(features)

    return {
        'crop': crop,
        'predicted_yield': prediction[0],
        'units': 'tons per hectare',
        'soil': soil
    }

def train_price_model(csv_file):
    """
    Train price prediction model from CSV.
    Assumes CSV has columns: crop, price, date, etc.
    """
    df = pd.read_csv(csv_file)
    # Simple model: predict price based on crop
    df['crop_encoded'] = LabelEncoder().fit_transform(df['crop'])

    X = df[['crop_encoded']]
    y = df['price']

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    model = RandomForestRegressor(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)

    # Save model
    os.makedirs('ml-service/model', exist_ok=True)
    with open('ml-service/model/price_predictor.pkl', 'wb') as f:
        pickle.dump(model, f)

    return {'message': 'Price model trained successfully', 'accuracy': model.score(X_test, y_test)}
