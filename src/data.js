export const vehicles = [
  { id: 1, number: "TS09AB1234", driver: "Ravi", speed: 45, status: "Active", location: "Gandhi Nagar", routeLabel: "Gandhi Nagar → HITEC City", fuel: 72, type: "Truck", position: [17.4239, 78.5045],
    route: [[17.4239,78.5045],[17.429,78.472],[17.433,78.443],[17.438,78.412],[17.4435,78.3772]] },
  { id: 2, number: "TS08CD5678", driver: "Arjun", speed: 32, status: "Active", location: "Secunderabad", routeLabel: "Secunderabad → Kukatpally", fuel: 14, type: "Van", position: [17.4399, 78.4983],
    route: [[17.4399,78.4983],[17.452,78.472],[17.465,78.447],[17.48,78.423],[17.4948,78.3996]] },
  { id: 3, number: "TS10EF9012", driver: "Kiran", speed: 0, status: "Stopped", location: "Chaderghat", routeLabel: "Chaderghat → LB Nagar", fuel: 55, type: "Car", position: [17.386, 78.489],
    route: [[17.386,78.489],[17.382,78.512],[17.372,78.535],[17.36,78.552]] },
  { id: 4, number: "TS07GH3456", driver: "Suresh", speed: 58, status: "Active", location: "Uppal", routeLabel: "Uppal → Begumpet", fuel: 88, type: "Truck", position: [17.4057, 78.5591],
    route: [[17.4057,78.5591],[17.418,78.53],[17.43,78.502],[17.4447,78.4663]] },
];
export const alerts = [
  { id: 1, type: "Low Fuel", vehicle: "TS08CD5678", message: "Fuel is at 14%, below the 15% alert level", time: "10 mins ago", severity: "high" },
  { id: 2, type: "Vehicle Stopped", vehicle: "TS10EF9012", message: "Stopped at Chaderghat for 20 minutes", time: "20 mins ago", severity: "medium" },
  { id: 3, type: "Maintenance Due", vehicle: "TS09AB1234", message: "Scheduled service due this week", time: "1 hour ago", severity: "low" },
];
export const drivers = [
  { name: "Ravi", vehicle: "TS09AB1234", phone: "98XXXXXX01", rating: 4.8, trips: 132, status: "On Trip" },
  { name: "Arjun", vehicle: "TS08CD5678", phone: "98XXXXXX02", rating: 4.6, trips: 98, status: "On Trip" },
  { name: "Kiran", vehicle: "TS10EF9012", phone: "98XXXXXX03", rating: 4.9, trips: 154, status: "Available" },
  { name: "Suresh", vehicle: "TS07GH3456", phone: "98XXXXXX04", rating: 4.7, trips: 121, status: "On Trip" },
];
export const trips = [
  { id: "TRP-1001", vehicle: "TS09AB1234", from: "Gandhi Nagar", to: "HITEC City", distance: "14.2 km", status: "In Progress" },
  { id: "TRP-1002", vehicle: "TS08CD5678", from: "Secunderabad", to: "Kukatpally", distance: "11.5 km", status: "In Progress" },
  { id: "TRP-1003", vehicle: "TS10EF9012", from: "Chaderghat", to: "LB Nagar", distance: "8.1 km", status: "Completed" },
  { id: "TRP-1004", vehicle: "TS07GH3456", from: "Uppal", to: "Begumpet", distance: "12.7 km", status: "In Progress" },
];
