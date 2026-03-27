import math

def get_curved_air_route(source, destination, points=20, offset=0.2):
    """
    Simulates a flight path by drawing an arc (using a simple quadratic bezier-like interpolation on a 2D plane).
    Real world would use Great Circle geometry, but this provides the curved visual effect for maps.
    source: [lng, lat]
    destination: [lng, lat]
    """
    lng1, lat1 = source
    lng2, lat2 = destination
    
    # Calculate a simple curved trajectory
    # Offset determines the peak of the curve.
    
    mid_lng = (lng1 + lng2) / 2
    mid_lat = (lat1 + lat2) / 2
    
    # Perpendicular vector to create a curve
    dx = lng2 - lng1
    dy = lat2 - lat1
    dist = math.sqrt(dx*dx + dy*dy)
    
    # If the distance is too tiny, just draw a line
    if dist < 0.1:
        return {"coordinates": [source, destination]}

    # Normal vector for curvature (pointing "up" or "north" typically for northern hemisphere routes)
    n_x = -dy / dist
    n_y = dx / dist

    # Peak of the curve
    peak_lng = mid_lng + (n_x * dist * offset)
    peak_lat = mid_lat + (n_y * dist * offset)
    
    coords = []
    # Quadratic Bezier Curve interpolation
    for i in range(points + 1):
        t = i / points
        # B(t) = (1-t)^2 P0 + 2(1-t)t P1 + t^2 P2
        lng = ((1-t)**2)*lng1 + 2*(1-t)*t*peak_lng + (t**2)*lng2
        lat = ((1-t)**2)*lat1 + 2*(1-t)*t*peak_lat + (t**2)*lat2
        coords.append([lng, lat])
        
    return coords

def generate_air_routes(source, destination):
    """
    Returns (old_route, optimized_route, distance, eta)
    Old Route: Standard curved flight path
    Optimized: Same destination, but exaggerated curve evading "risk" zone
    """
    old_coords = get_curved_air_route(source, destination, offset=0.1)
    new_coords = get_curved_air_route(source, destination, offset=0.3) # Avoids storm
    
    # Rough distance calc
    distance = sum([math.sqrt((new_coords[i][0]-new_coords[i-1][0])**2 + (new_coords[i][1]-new_coords[i-1][1])**2) * 111 for i in range(1, len(new_coords))])
    
    eta = f"{int(distance / 800)}h {int((distance % 800) / 13)}m" if distance > 800 else "1h 30m"
    
    return (
        {"coordinates": old_coords},
        {"coordinates": new_coords},
        distance,
        eta
    )
