from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import random
import math

app = FastAPI(title="Smart Food Waste Redistribution API")

# Setup CORS to allow frontend connections
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class EventData(BaseModel):
    meals_prepared: int
    expected_customers: int
    event_type: str

class NotificationData(BaseModel):
    ngo_id: int
    surplus_amount: int

@app.get("/")
def read_root():
    return {"status": "Backend is running!"}

@app.post("/api/predict")
def predict_surplus(data: EventData):
    """
    Mock ML Model:
    Estimates surplus based on event type heuristics and random variance.
    """
    if data.meals_prepared < 0 or data.expected_customers < 0:
        raise HTTPException(status_code=400, detail="Invalid inputs")
    
    # Simple logic
    diff = data.meals_prepared - data.expected_customers
    base_surplus = max(0, diff)
    
    # Event mult
    multipliers = {
        "wedding": 1.2,
        "conference": 1.1,
        "buffet": 1.3,
        "restaurant_daily": 1.0,
        "hotel": 1.2
    }
    mult = multipliers.get(data.event_type.lower(), 1.0)
    
    # Random factor between 0.9 and 1.1 imitating a model
    predicted_surplus = math.ceil(base_surplus * mult * random.uniform(0.9, 1.1))
    
    # We wouldn't predict MORE surplus than meals prepared obviously.
    predicted_surplus = min(predicted_surplus, data.meals_prepared)
    
    return {"predicted_surplus": predicted_surplus}

@app.get("/api/ngos")
def get_nearby_ngos(lat: float, lng: float):
    """
    Returns a mock list of nearby NGOs based on a coordinate.
    """
    ngos = [
        {"id": 1, "name": "Food Rescue Foundation", "distance": "1.2 km", "lat": lat + 0.015, "lng": lng + 0.01},
        {"id": 2, "name": "City Helpers", "distance": "2.5 km", "lat": lat - 0.015, "lng": lng + 0.005},
        {"id": 3, "name": "Community Soup Kitchen", "distance": "3.1 km", "lat": lat + 0.008, "lng": lng - 0.02},
        {"id": 4, "name": "Global Food Share", "distance": "5.0 km", "lat": lat - 0.03, "lng": lng - 0.01},
    ]
    return {"ngos": ngos}

@app.post("/api/notify")
def notify_ngo(data: NotificationData):
    """
    Mock notification endpoint
    """
    return {"status": "success", "message": f"Successfully notified NGO #{data.ngo_id} about {data.surplus_amount} surplus meals."}
