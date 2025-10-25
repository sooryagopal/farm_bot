import requests
from flask import Blueprint, jsonify
import os

weather_bp = Blueprint('weather', __name__)

import sys
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from settings import WEATHER_API_KEY

# Use the API key from settings
OPENWEATHER_API_KEY = WEATHER_API_KEY
BASE_URL = "http://api.openweathermap.org/data/2.5"

def kelvin_to_celsius(kelvin):
    return round(kelvin - 273.15, 1)

@weather_bp.route('/weather/<city>', methods=['GET'])
def get_weather(city):
    """
    Get current weather for a city
    """
    try:
        # Get current weather
        url = f"{BASE_URL}/weather"
        params = {
            'q': city,
            'appid': OPENWEATHER_API_KEY,
            'units': 'metric'  # Get temperature in Celsius directly
        }
        
        response = requests.get(url, params=params)
        
        if response.status_code == 200:
            data = response.json()
            
            weather_info = {
                'temperature': data['main']['temp'],
                'humidity': data['main']['humidity'],
                'description': data['weather'][0]['description'],
                'wind_speed': data['wind']['speed'],
                'city': data['name'],
                'country': data['sys']['country']
            }
            
            return jsonify(weather_info)
        else:
            return jsonify({'error': 'City not found'}), 404
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@weather_bp.route('/forecast/<city>', methods=['GET'])
def get_forecast(city):
    """
    Get 5-day weather forecast for a city
    """
    try:
        url = f"{BASE_URL}/forecast"
        params = {
            'q': city,
            'appid': OPENWEATHER_API_KEY,
            'units': 'metric'
        }
        
        response = requests.get(url, params=params)
        
        if response.status_code == 200:
            data = response.json()
            
            # Process 5-day forecast (data comes in 3-hour intervals)
            forecast = []
            for item in data['list']:
                forecast_item = {
                    'datetime': item['dt_txt'],
                    'temperature': item['main']['temp'],
                    'humidity': item['main']['humidity'],
                    'description': item['weather'][0]['description'],
                    'wind_speed': item['wind']['speed']
                }
                forecast.append(forecast_item)
            
            return jsonify({
                'city': data['city']['name'],
                'country': data['city']['country'],
                'forecast': forecast
            })
        else:
            return jsonify({'error': 'City not found'}), 404
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@weather_bp.route('/weather/agricultural/<city>', methods=['GET'])
def get_agricultural_weather(city):
    """
    Get weather data relevant for farming
    """
    try:
        # Get current weather
        current_url = f"{BASE_URL}/weather"
        params = {
            'q': city,
            'appid': OPENWEATHER_API_KEY,
            'units': 'metric'
        }
        
        response = requests.get(current_url, params=params)
        
        if response.status_code == 200:
            data = response.json()
            
            # Process data specifically for agricultural needs
            farming_weather = {
                'temperature': {
                    'current': data['main']['temp'],
                    'feels_like': data['main']['feels_like'],
                    'min': data['main']['temp_min'],
                    'max': data['main']['temp_max']
                },
                'humidity': data['main']['humidity'],
                'wind': {
                    'speed': data['wind']['speed'],
                    'direction': data['wind'].get('deg', 0)
                },
                'rain': data.get('rain', {}).get('1h', 0),  # Rain volume for last hour
                'clouds': data['clouds']['all'],  # Cloud coverage in percentage
                'description': data['weather'][0]['description'],
                'sunrise': data['sys']['sunrise'],
                'sunset': data['sys']['sunset'],
                'city': data['name'],
                'country': data['sys']['country']
            }
            
            # Add farming recommendations based on weather
            recommendations = []
            temp = data['main']['temp']
            humidity = data['main']['humidity']
            
            # Temperature-based recommendations
            if temp > 35:
                recommendations.append("High temperature alert: Consider additional irrigation")
            elif temp < 5:
                recommendations.append("Low temperature alert: Protect sensitive crops from frost")
                
            # Humidity-based recommendations
            if humidity > 80:
                recommendations.append("High humidity alert: Monitor for fungal diseases")
            elif humidity < 30:
                recommendations.append("Low humidity alert: Increase irrigation frequency")
                
            farming_weather['farming_recommendations'] = recommendations
            
            return jsonify(farming_weather)
        else:
            return jsonify({'error': 'City not found'}), 404
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500