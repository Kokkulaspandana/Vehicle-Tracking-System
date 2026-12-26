export const vehicles = [
  { id: 1, number: "TS09AB1234", driver: "Ravi", speed: 45, status: "Active", location: "Gandhi Nagar", fuel: 72, type: "Truck", position: [17.385, 78.4867],
    route: [[17.385,78.4867],[17.392,78.492],[17.401,78.5],[17.41,78.51],[17.418,78.518]] },
  { id: 2, number: "TS08CD5678", driver: "Arjun", speed: 32, status: "Active", location: "Secunderabad", fuel: 14, type: "Van", position: [17.4401, 78.3489],
    route: [[17.4401,78.3489],[17.445,78.39],[17.44,78.43],[17.433,78.465],[17.4399,78.4983]] },
  { id: 3, number: "TS10EF9012", driver: "Kiran", speed: 0, status: "Stopped", location: "Chaderghat", fuel: 55, type: "Car", position: [17.4065, 78.4772],
    route: [[17.4065,78.4772],[17.4,78.47],[17.395,78.465],[17.39,78.46]] },
  { id: 4, number: "TS07GH3456", driver: "Suresh", speed: 58, status: "Active", location: "Uppal", fuel: 88, type: "Truck", position: [17.4057, 78.5591],
    route: [[17.4057,78.5591],[17.41,78.53],[17.415,78.5],[17.42,78.475]] },
];
export const alerts = [
  { id: 1, type: "Overspeed", vehicle: "TS09AB1234", message: "Speed exceeded 80 km/h", time: "2 mins ago", severity: "high" },
  { id: 2, type: "Low Fuel", vehicle: "TS08CD5678", message: "Fuel below 15%", time: "10 mins ago", severity: "medium" },
  { id: 3, type: "Vehicle Offline", vehicle: "TS10EF9012", message: "No GPS signal", time: "20 mins ago", severity: "high" },
];
export const drivers = [
  { name: "Ravi", vehicle: "TS09AB1234", phone: "98XXXXXX01", rating: 4.8, trips: 132, status: "On Trip" },
  { name: "Arjun", vehicle: "TS08CD5678", phone: "98XXXXXX02", rating: 4.6, trips: 98, status: "On Trip" },
  { name: "Kiran", vehicle: "TS10EF9012", phone: "98XXXXXX03", rating: 4.9, trips: 154, status: "Available" },
  { name: "Suresh", vehicle: "TS07GH3456", phone: "98XXXXXX04", rating: 4.7, trips: 121, status: "On Trip" },
];
export const trips = [
  { id: "TRP-1001", vehicle: "TS09AB1234", from: "Gandhi Nagar", to: "Hitech City", distance: "14.2 km", status: "In Progress" },
  { id: "TRP-1002", vehicle: "TS08CD5678", from: "Secunderabad", to: "Kukatpally", distance: "11.5 km", status: "In Progress" },
  { id: "TRP-1003", vehicle: "TS10EF9012", from: "Chaderghat", to: "LB Nagar", distance: "8.1 km", status: "Completed" },
  { id: "TRP-1004", vehicle: "TS07GH3456", from: "Uppal", to: "Begumpet", distance: "12.7 km", status: "In Progress" },
];
