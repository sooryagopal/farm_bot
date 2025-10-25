import sys
sys.path.append('backend')
from app import app
import json

print('App created successfully')
print('Testing routes')

with app.test_client() as client:
    response = client.post('/api/chat', json={'message':'What is the weather today?'})
    print('Weather Response:', response.get_json())

    response4 = client.post('/api/chat', json={'message':'What is the yield for rice?'})
    print('Yield Chat Response:', response4.get_json())

    response5 = client.post('/api/chat', json={'message':'Fertilizer for wheat'})
    print('Fertilizer Chat Response:', response5.get_json())

    # Test fertilizer
    response2 = client.post('/api/fertilizer-recommend', json={'crop':'rice', 'soil_n':50, 'soil_p':20, 'soil_k':30, 'area':1})
    print('Fertilizer Response:', response2.get_json())

    # Test yield predict
    response3 = client.post('/api/yield-predict', json={'crop':'rice', 'soil':{'N':90, 'P':42, 'K':43}})
    print('Yield Response:', response3.get_json())

    # Test CSV upload for yield
    with open('sample_yield_data.csv', 'rb') as f:
        response6 = client.post('/api/train-yield-model', data={'file': f})
        print('Train Yield Model Response:', response6.get_json())

    # Test CSV upload for price
    with open('sample_price_data.csv', 'rb') as f:
        response7 = client.post('/api/train-price-model', data={'file': f})
        print('Train Price Model Response:', response7.get_json())
