from waitress import serve
from app import app
import logging

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s [%(levelname)s] %(message)s',
    handlers=[
        logging.FileHandler('server.log'),
        logging.StreamHandler()
    ]
)

if __name__ == '__main__':
    try:
        logging.info('Starting server on port 5000...')
        serve(app, host='0.0.0.0', port=5000, threads=4)
    except Exception as e:
        logging.error(f'Server error: {e}')