from sqlalchemy import Column, Integer, String, Float, DateTime, JSON, ForeignKey
from sqlalchemy.orm import relationship
import datetime
from .database import Base

class Route(Base):
    __tablename__ = "routes"

    id = Column(Integer, primary_key=True, index=True)
    source = Column(String, index=True)
    destination = Column(String, index=True)
    mode = Column(String) # air/ship/road
    old_route = Column(JSON)
    optimized_route = Column(JSON)
    distance = Column(Float)
    eta = Column(String)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    # Relationships (if any)
    shipments = relationship("Shipment", back_populates="route")

class Risk(Base):
    __tablename__ = "risks"

    id = Column(Integer, primary_key=True, index=True)
    location = Column(String, index=True)
    risk_score = Column(Float)
    reason = Column(String)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)

class Shipment(Base):
    __tablename__ = "shipments"

    id = Column(Integer, primary_key=True, index=True)
    route_id = Column(Integer, ForeignKey("routes.id"))
    status = Column(String, index=True)
    current_location = Column(String)

    route = relationship("Route", back_populates="shipments")
