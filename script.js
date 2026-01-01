var calendar = document.getElementById("calendar");
var months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];
var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
months.forEach(function (month, index) {
    var monthDiv = document.createElement("div");
    monthDiv.className = "month";
    var title = document.createElement("h2");
    title.innerText = "".concat(month, " 2026");
    monthDiv.appendChild(title);
    var daysRow = document.createElement("div");
    daysRow.className = "days";
    days.forEach(function (d) {
        var day = document.createElement("div");
        day.className = "day";
        day.innerText = d;
        daysRow.appendChild(day);
    });
    var firstDay = new Date(2026, index, 1).getDay();
    var totalDays = new Date(2026, index + 1, 0).getDate();
    for (var i = 0; i < firstDay; i++) {
        daysRow.appendChild(document.createElement("div"));
    }
    for (var d = 1; d <= totalDays; d++) {
        var date = document.createElement("div");
        date.className = "date";
        date.innerText = d.toString();
        daysRow.appendChild(date);
    }
    monthDiv.appendChild(daysRow);
    calendar.appendChild(monthDiv);
});
