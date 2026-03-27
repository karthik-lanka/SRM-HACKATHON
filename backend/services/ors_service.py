import os
import requests

def get_ors_route(source: list, destination: list) -> tuple:
    """
    Returns (old_route_geojson, new_route_geojson, distance_km, eta)
    source: [lng, lat]
    destination: [lng, lat]
    """
    api_key = os.environ.get("ORS_API_KEY")

    if api_key:
        # Call openrouteservice
        headers = {
            'Accept': 'application/json, application/geo+json, application/gpx+xml, img/png; charset=utf-8',
            'Authorization': api_key,
            'Content-Type': 'application/json; charset=utf-8'
        }
        
        # Simplified for demonstration. Normally you get alternatives.
        body = {
            "coordinates": [source, destination],
            "extra_info": ["steepness"]
        }
        try:
            response = requests.post(
                'https://api.openrouteservice.org/v2/directions/driving-hgv/geojson', 
                json=body, headers=headers
            )
            data = response.json()
            # Extract geometry
            if "features" in data and len(data["features"]) > 0:
                geom = data["features"][0]["geometry"]
                props = data["features"][0]["properties"]["segments"][0]
                distance = props["distance"] / 1000.0 # km
                duration = props["duration"] / 3600.0 # hours
                eta = f"{round(duration, 1)} hrs"
                
                return geom, geom, distance, eta
        except Exception as e:
            print(f"ORS API Error: {e}")

    # Fallback / Mock
    old_route = {"type": "LineString", "coordinates": [source, [ (source[0]+destination[0])/2, (source[1]+destination[1])/2 + 0.1 ], destination]}
    new_route = {"type": "LineString", "coordinates": [source, [ (source[0]+destination[0])/2 - 0.1, (source[1]+destination[1])/2 - 0.1 ], destination]}
    
    return old_route, new_route, 120.5, "2h 15m"
