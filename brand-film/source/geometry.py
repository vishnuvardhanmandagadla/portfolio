"""Exact logo geometry, traced from the original (units: 74 wide, 157.5 tall)."""
TOP = [(0,0),(74,0),(74,13),(37,50),(0,13)]
CHEV = [(0,20),(37,56.5),(74,20),(74,66.5),(37,103),(0,66.5)]
PIECES = [TOP, CHEV, [(x,y+54.5) for x,y in CHEV]]
W, H = 74.0, 157.5
