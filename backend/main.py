from fastapi import FastAPI
from pydantic import BaseModel
import pickle
import pandas as pd
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Allow React to communicate with this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, replace with specific domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the Model
try:
    with open('quake_model.pkl', 'rb') as f:
        model = pickle.load(f)
except FileNotFoundError:
    model = None
    print("WARNING: Model file not found. Please ensure quake_model.pkl is in the folder.")

# Define the input data structure
class QuakeInput(BaseModel):
    lat: float
    lon: float
    depth: float

@app.get("/")
def home():
    return {"message": "Earthquake Prediction API is running"}

@app.post("/predict")
def predict(data: QuakeInput):
    if not model:
        return {"error": "Model not loaded"}
    
    # Create DataFrame for model
    input_df = pd.DataFrame([[data.lat, data.lon, data.depth]], 
                            columns=['lat', 'lon', 'depth'])
    
    prediction = model.predict(input_df)[0]
    return {"prediction": prediction}