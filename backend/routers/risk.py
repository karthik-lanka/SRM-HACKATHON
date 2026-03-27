from fastapi import APIRouter
import random

router = APIRouter(
    prefix="/risk",
    tags=["Risk Monitoring"]
)

@router.get("/current")
def get_current_risks():
    """
    Mocks Weather API and News API integration.
    Returns composite risk score and geolocated risk zones (lat, lng, radius, severity).
    """
    return {
        "global_risk_score": 7.4, # out of 10
        "risk_zones": [
            {
                "id": "R1",
                "type": "weather",
                "severity": "critical",
                "name": "Super Typhoon Kong-rey",
                "coordinates": [121.5, 23.5], # Near Taiwan
                "radius_km": 600,
                "description": "Category 5 equivalent storm causing mass port disruption."
            },
            {
                "id": "R2",
                "type": "geopolitical",
                "severity": "critical",
                "name": "Red Sea Blockade",
                "coordinates": [40.0, 15.0], # Red Sea
                "radius_km": 800,
                "description": "Vessel threat elevated. Avoiding Bab el-Mandeb strait."
            },
            {
                "id": "R3",
                "type": "congestion",
                "severity": "warning",
                "name": "Panama Canal Drought",
                "coordinates": [-79.52, 9.1], # Panama
                "radius_km": 200,
                "description": "Draft limits enforced, vessel backlog reaching 112 ships."
            }
        ]
    }
