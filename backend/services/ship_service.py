import math

def generate_ship_routes(source, destination):
    """
    Returns (old_route, optimized_route, distance, eta)
    Simulates navigating maritime channels
    """
    lng1, lat1 = source
    lng2, lat2 = destination
    
    # Old direct path
    old_coords = [[lng1, lat1], [lng2, lat2]]
    
    # Optimized path bypassing a hypothetical node in the center 
    mid_lng = (lng1 + lng2) / 2
    mid_lat = (lat1 + lat2) / 2
    
    # "Sea Safe" Detour (moves south to avoid storm/pirates)
    detour_lat = mid_lat - 10 if lat1 > 0 else mid_lat + 10
    
    new_coords = [
        [lng1, lat1],
        [mid_lng - 5, detour_lat],
        [mid_lng + 5, detour_lat],
        [lng2, lat2]
    ]

    distance = sum([math.sqrt((new_coords[i][0]-new_coords[i-1][0])**2 + (new_coords[i][1]-new_coords[i-1][1])**2) * 111 for i in range(1, len(new_coords))])
    
    eta = f"{int(distance / 40)}h {int((distance % 40) / 0.6)}m"  # Ships are 20x slower than planes roughly
    
    return (
        {"coordinates": old_coords},
        {"coordinates": new_coords},
        distance,
        eta
    )
