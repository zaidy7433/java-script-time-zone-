var today = new Date();

// Karachi Time
var karachi = today.toLocaleString("en-US", {
    timeZone: "Asia/Karachi"
});

// London Time
var london = today.toLocaleString("en-US", {
    timeZone: "Europe/London"
});

// New York Time
var newYork = today.toLocaleString("en-US", {
    timeZone: "America/New_York"
});

// Tokyo Time
var tokyo = today.toLocaleString("en-US", {
    timeZone: "Asia/Tokyo"
});

console.log("Karachi Time: " + karachi);
console.log("London Time: " + london);
console.log("New York Time: " + newYork);
console.log("Tokyo Time: " + tokyo);