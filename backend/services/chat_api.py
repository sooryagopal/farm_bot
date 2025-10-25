import requests
import re
import google.generativeai as genai
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from settings import GEMINI_API_KEY
from .fertilizer_api import recommend_fertilizer
from .yield_api import predict_yield

genai.configure(api_key=GEMINI_API_KEY)
model = genai.GenerativeModel('gemini-pro')

def get_weather(location='Mumbai'):
    """
    Get real-time weather data from the weather service
    """
    try:
        response = requests.get(f'http://localhost:5000/api/weather/agricultural/{location}')
        if response.status_code == 200:
            weather_data = response.json()
            return {
                'location': f"{weather_data['city']}, {weather_data['country']}",
                'temperature': weather_data['temperature']['current'],
                'humidity': weather_data['humidity'],
                'description': weather_data['description'],
                'recommendations': weather_data.get('farming_recommendations', [])
            }
        else:
            return {
                'error': 'Could not fetch weather data',
                'location': location,
                'temperature': 25,
                'humidity': 60,
                'description': 'Weather data unavailable'
            }
    except Exception as e:
        print(f"Error fetching weather: {e}")
        return {
            'error': 'Could not fetch weather data',
            'location': location,
            'temperature': 25,
            'humidity': 60,
            'description': 'Weather data unavailable'
        }

def process_chat_message(message):
    """
    Process chat message and return appropriate response.
    """
    message = message.lower()

    if 'weather' in message:
        # Try to extract location from message
        location_match = re.search(r'weather (?:in|at|for) ([a-zA-Z\s]+)', message)
        location = location_match.group(1) if location_match else 'Mumbai'
        
        weather = get_weather(location)
        response = f"The weather in {weather['location']} is {weather['description']} with {weather['temperature']}°C and {weather['humidity']}% humidity."
        
        # Add farming recommendations if available
        if 'recommendations' in weather and weather['recommendations']:
            response += "\n\nFarming recommendations based on current weather:"
            for rec in weather['recommendations']:
                response += f"\n- {rec}"
                
        return response

    elif 'yield' in message:
        # Extract crop from message, e.g., "yield for rice"
        crop_match = re.search(r'yield for (\w+)', message)
        if crop_match:
            crop = crop_match.group(1)
            # Mock soil data
            soil = {'N': 90, 'P': 42, 'K': 43}
            prediction = predict_yield(crop, soil)
            if 'error' in prediction:
                return prediction['error']
            return f"Predicted yield for {crop} is {prediction['predicted_yield']} {prediction['units']}."
        else:
            return "Please specify the crop for yield prediction, e.g., 'yield for rice'."

    elif 'fertilizer' in message:
        # Extract crop from message, e.g., "fertilizer for wheat"
        crop_match = re.search(r'fertilizer for (\w+)', message)
        if crop_match:
            crop = crop_match.group(1)
            # Mock soil data
            soil_n, soil_p, soil_k, area = 50, 20, 30, 1
            rec = recommend_fertilizer(crop, soil_n, soil_p, soil_k, area)
            if 'error' in rec:
                return rec['error']
            return f"For {crop}, recommended fertilizer: N: {rec['recommended_fertilizer']['N']} kg, P: {rec['recommended_fertilizer']['P']} kg, K: {rec['recommended_fertilizer']['K']} kg per hectare."
        else:
            return "Please specify the crop for fertilizer recommendation, e.g., 'fertilizer for wheat'."

    else:
        return "I'm sorry, I can help with weather, yield prediction, and fertilizer recommendations. Please ask about those topics."
