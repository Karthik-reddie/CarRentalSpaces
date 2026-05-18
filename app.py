from flask import Flask, jsonify, request
from flask_cors import CORS
from math import radians, cos, sin, asin, sqrt
import uuid

app = Flask(__name__)
CORS(app)

spaces = [
    {
        'id': 'space-101',
        'name': 'Skyline Parking Hub',
        'owner': 'Amit Rao',
        'address': 'Hitech City Road, Hyderabad, Telangana',
        'latitude': 17.4474,
        'longitude': 78.3918,
        'pricePerHour': 220,
        'totalSlots': 24,
        'availableSlots': 8,
        'imageUrl': 'https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=1200&q=80',
        'description': 'Secure covered parking with EV charging access close to the IT corridor.',
        'rating': 4.7,
        'city': 'Hyderabad'
    },
    {
        'id': 'space-102',
        'name': 'Breeze Avenue Parking',
        'owner': 'Neha Sharma',
        'address': 'MG Road Junction, Bangalore, Karnataka',
        'latitude': 12.9763,
        'longitude': 77.6033,
        'pricePerHour': 250,
        'totalSlots': 18,
        'availableSlots': 6,
        'imageUrl': 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
        'description': 'Open-air rental space near city center and metro station.',
        'rating': 4.6,
        'city': 'Bangalore'
    }
]

bookings = []


def haversine(lat1, lon1, lat2, lon2):
    """Calculate distance between two coordinates in KM."""
    lon1, lat1, lon2, lat2 = map(
        radians,
        [lon1, lat1, lon2, lat2]
    )

    dlon = lon2 - lon1
    dlat = lat2 - lat1

    a = (
        sin(dlat / 2) ** 2
        + cos(lat1) * cos(lat2) * sin(dlon / 2) ** 2
    )

    c = 2 * asin(sqrt(a))

    return 6371 * c


# -----------------------------------
# HOME ROUTE
# -----------------------------------

@app.route('/', methods=['GET'])
def home():
    return jsonify({
        'message': 'Car Rental Spaces Backend Running!'
    })


# -----------------------------------
# GET ALL SPACES
# -----------------------------------

@app.route('/api/spaces', methods=['GET'])
def get_spaces():
    return jsonify({
        'spaces': spaces
    })


# -----------------------------------
# ADD NEW SPACE
# -----------------------------------

@app.route('/api/spaces', methods=['POST'])
def add_space():
    data = request.get_json() or {}
    total_slots = int(data.get('totalSlots', 0))
    available_slots = int(data.get('availableSlots', 0))

    new_space = {
        'id': f"space-{uuid.uuid4().hex[:8]}",
        'name': data.get('name', ''),
        'owner': data.get('owner', ''),
        'address': data.get('address', ''),
        'latitude': float(data.get('latitude', 0)),
        'longitude': float(data.get('longitude', 0)),
        'pricePerHour': float(data.get('pricePerHour', 0)),
        'totalSlots': total_slots,
        'availableSlots': min(available_slots, total_slots),
        'imageUrl': data.get('imageUrl', ''),
        'description': data.get('description', ''),
        'rating': float(data.get('rating', 4.5)),
        'city': data.get('city', 'Unknown')
    }

    spaces.append(new_space)

    return jsonify({
        'message': 'Space added successfully',
        'space': new_space
    }), 201


# -----------------------------------
# GET NEARBY SPACES
# -----------------------------------

@app.route('/api/spaces/nearby', methods=['GET'])
def get_nearby_spaces():

    lat = request.args.get('latitude', type=float)
    lon = request.args.get('longitude', type=float)
    radius = request.args.get('radius', default=50.0, type=float)

    if lat is None or lon is None:
        return jsonify({
            'error': 'latitude and longitude are required'
        }), 400

    nearby = []

    for space in spaces:

        distance = haversine(
            lat,
            lon,
            space['latitude'],
            space['longitude']
        )

        if distance <= radius:

            nearby_space = space.copy()

            nearby_space['distance'] = round(distance, 2)

            nearby.append(nearby_space)

    nearby.sort(key=lambda x: x['distance'])

    return jsonify({
        'nearby': nearby
    })


# -----------------------------------
# GET BOOKINGS
# -----------------------------------

@app.route('/api/bookings', methods=['GET'])
def get_bookings():
    return jsonify({
        'bookings': bookings
    })


# -----------------------------------
# CREATE BOOKING
# -----------------------------------

@app.route('/api/bookings', methods=['POST'])
def create_booking():

    data = request.get_json() or {}
    space_id = data.get('spaceId')
    matching_space = next((space for space in spaces if space['id'] == space_id), None)

    if matching_space is None:
        return jsonify({
            'error': 'Space not found'
        }), 404

    if matching_space['availableSlots'] < 1:
        return jsonify({
            'error': 'No slots available for this space'
        }), 409

    booking = {
        'id': f"BKG-{uuid.uuid4().hex[:6].upper()}",
        'spaceId': space_id,
        'spaceName': data.get('spaceName'),
        'userName': data.get('userName'),
        'carNumber': data.get('carNumber'),
        'duration': int(data.get('duration', 1)),
        'startTime': data.get('startTime', ''),
        'totalPrice': float(data.get('totalPrice', 0)),
        'status': 'Confirmed'
    }

    bookings.append(booking)
    matching_space['availableSlots'] -= 1

    return jsonify({
        'message': 'Booking created successfully',
        'booking': booking
    }), 201


# -----------------------------------
# DELETE BOOKING
# -----------------------------------

@app.route('/api/bookings/<booking_id>', methods=['DELETE'])
def cancel_booking(booking_id):

    global bookings
    booking_to_cancel = next(
        (booking for booking in bookings if booking['id'] == booking_id),
        None
    )

    if booking_to_cancel is None:
        return jsonify({
            'error': 'Booking not found'
        }), 404

    bookings = [
        booking
        for booking in bookings
        if booking['id'] != booking_id
    ]
    matching_space = next(
        (space for space in spaces if space['id'] == booking_to_cancel['spaceId']),
        None
    )

    if matching_space is not None:
        matching_space['availableSlots'] = min(
            matching_space['totalSlots'],
            matching_space['availableSlots'] + 1
        )

    return jsonify({
        'message': 'Booking cancelled successfully'
    })


# -----------------------------------
# RUN SERVER
# -----------------------------------

if __name__ == '__main__':
    app.run(
        debug=True,
        host='0.0.0.0',
        port=5000
    )
