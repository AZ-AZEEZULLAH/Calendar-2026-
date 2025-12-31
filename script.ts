let currentMonth: number = 0; // January
let currentYear: number = 2026;

const monthNames: string[] = [
  "January", "February", "March", "April",
  "May", "June", "July", "August",
  "September", "October", "November", "December"
];

function generateCalendar(month: number, year: number): void {
  const calendarBody = document.getElementById("calendarBody") as HTMLElement;
  const monthYear = document.getElementById("monthYear") as HTMLElement;

  calendarBody.innerHTML = "";
  monthYear.innerText = `${monthNames[month]} ${year}`;

  const firstDay: number = new Date(year, month, 1).getDay();
  const daysInMonth: number = new Date(year, month + 1, 0).getDate();

  let date: number = 1;

  for (let i = 0; i < 6; i++) {
    const row = document.createElement("tr");

    for (let j = 0; j < 7; j++) {
      const cell = document.createElement("td");

      if (i === 0 && j < firstDay) {
        cell.innerHTML = "";
      } else if (date > daysInMonth) {
        break;
      } else {
        cell.innerHTML = date.toString();
        date++;
      }

      row.appendChild(cell);
    }

    calendarBody.appendChild(row);
  }
}

function nextMonth(): void {
  currentMonth++;
  if (currentMonth > 11) {
    currentMonth = 0;
  }
  generateCalendar(currentMonth, currentYear);
}

function prevMonth(): void {
  currentMonth--;
  if (currentMonth < 0) {
    currentMonth = 11;
  }
  generateCalendar(currentMonth, currentYear);
}

window.onload = () => {
  generateCalendar(currentMonth, currentYear);
};
