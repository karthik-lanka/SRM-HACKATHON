from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from .. import models, database
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from ..services.ors_service import get_ors_route
from ..services.air_service import generate_air_routes
from ..services.ship_service import generate_ship_routes
import json

router = APIRouter(
    prefix="/route",
    tags=["Route Operations"]
)

class RouteRequest(BaseModel):
    source: List[float] # [lng, lat]
    destination: List[float] # [lng, lat]
    mode: str # "road", "air", "ship"

class RouteResponse(BaseModel):
    id: Optional[int]
    source: str
    destination: str
    mode: str
    old_route: Dict[str, Any]
    optimized_route: Dict[str, Any]
    distance: float
    eta: str

@router.post("/calculate", response_model=RouteResponse)
def calculate_route(request: RouteRequest, db: Session = Depends(database.get_db)):
    mode = request.mode.lower()
    
    try:
        if mode == "road":
            old_route_geom, new_route_geom, distance, eta = get_ors_route(request.source, request.destination)
        elif mode == "air":
            old_route_geom, new_route_geom, distance, eta = generate_air_routes(request.source, request.destination)
        elif mode == "ship":
             old_route_geom, new_route_geom, distance, eta = generate_ship_routes(request.source, request.destination)
        else:
            raise HTTPException(status_code=400, detail="Invalid transport mode")
    except Exception as e:
        # Fallback to straight lines if API fails
        print(f"Route Gen Failed: {e}")
        old_route_geom = {"coordinates": [request.source, request.destination]}
        new_route_geom = {"coordinates": [request.source, request.destination]}
        distance = 0.0
        eta = "N/A"

    db_route = models.Route(
        source=json.dumps(request.source),
        destination=json.dumps(request.destination),
        mode=mode,
        old_route=old_route_geom,
        optimized_route=new_route_geom,
        distance=distance,
        eta=eta
    )
    db.add(db_route)
    db.commit()
    db.refresh(db_route)

    return db_route

@router.get("/history", response_model=List[RouteResponse])
def get_routes(skip: int = 0, limit: int = 20, db: Session = Depends(database.get_db)):
    routes = db.query(models.Route).order_by(models.Route.created_at.desc()).offset(skip).limit(limit).all()
    for route in routes:
        route.old_route = route.old_route if route.old_route else {}
        route.optimized_route = route.optimized_route if route.optimized_route else {}
    return routes
