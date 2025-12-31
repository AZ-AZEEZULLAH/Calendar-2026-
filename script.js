var currentMonth = 0; // January
var currentYear = 2026;
var monthNames = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
];
function generateCalendar(month, year) {
    var calendarBody = document.getElementById("calendarBody");
    var monthYear = document.getElementById("monthYear");
    calendarBody.innerHTML = "";
    monthYear.innerText = "".concat(monthNames[month], " ").concat(year);
    var firstDay = new Date(year, month, 1).getDay();
    var daysInMonth = new Date(year, month + 1, 0).getDate();
    var date = 1;
    for (var i = 0; i < 6; i++) {
        var row = document.createElement("tr");
        for (var j = 0; j < 7; j++) {
            var cell = document.createElement("td");
            if (i === 0 && j < firstDay) {
                cell.innerHTML = "";
            }
            else if (date > daysInMonth) {
                break;
            }
            else {
                cell.innerHTML = date.toString();
                date++;
            }
            row.appendChild(cell);
        }
        calendarBody.appendChild(row);
    }
}
function nextMonth() {
    currentMonth++;
    if (currentMonth > 11) {
        currentMonth = 0;
    }
    generateCalendar(currentMonth, currentYear);
}
function prevMonth() {
    currentMonth--;
    if (currentMonth < 0) {
        currentMonth = 11;
    }
    generateCalendar(currentMonth, currentYear);
}
window.onload = function () {
    generateCalendar(currentMonth, currentYear);
};
