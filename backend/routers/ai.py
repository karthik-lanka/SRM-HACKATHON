from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Dict, Any
import json

router = APIRouter(
    prefix="/ai",
    tags=["AI Analysis"]
)

class AnalysisRequest(BaseModel):
    mode: str
    route_data: Dict[str, Any]

class AnalysisResponse(BaseModel):
    summary: str
    recommendations: List[str]
    reasoning: str

@router.post("/analyze", response_model=AnalysisResponse)
def analyze_route(request: AnalysisRequest):
    """
    Simulates calling Google Gemini or a localized LLM to generate strict structured insight
    based on the routing choice. 
    """
    mode = request.mode.lower()
    
    if mode == "air":
        return {
            "summary": "High-priority cargo diverted heavily south over Pacific to evade Category 5 Kong-rey typhoon.",
            "recommendations": [
                "Schedule priority refueling in Honolulu",
                "Approve 12% boost in aviation fuel spend",
                "Alert destination port of revised ETA (+3.5hrs)"
            ],
            "reasoning": "Standard great-circle path crossed directly into 140kt wind shear zone. The detour adds 840 miles but guarantees structural safety."
        }
    elif mode == "ship":
        return {
            "summary": "Maritime bulk transit diverted around Cape of Good Hope avoiding Bab el-Mandeb.",
            "recommendations": [
                "Implement +14 day buffered inventory model",
                "Apply fuel hedging for extended diesel burn",
                "Reduce cruising speed by 1 knot to maximize efficiency"
            ],
            "reasoning": "Piracy and kinetic threats in the Red Sea approach present a critical hull risk. Rerouting is mandatory despite severe ETA impact."
        }
    else:
        # Road
        return {
            "summary": "Inland transport avoiding severe structural bottlenecks near major interchange.",
            "recommendations": [
                "Dispatch convoy beta on secondary highway system",
                "Pre-clear local state tolls automatically",
                "Monitor bridge weight limits on detour"
            ],
            "reasoning": "Primary I-40 corridor blocked. Real-time GPS mapping indicates secondary routes are flowing freely."
        }
