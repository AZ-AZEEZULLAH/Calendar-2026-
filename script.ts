const calendar = document.getElementById("calendar") as HTMLElement;

const months = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];

const days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

months.forEach((month, index) => {
  const monthDiv = document.createElement("div");
  monthDiv.className = "month";

  const title = document.createElement("h2");
  title.innerText = `${month} 2026`;
  monthDiv.appendChild(title);

  const daysRow = document.createElement("div");
  daysRow.className = "days";

  days.forEach(d => {
    const day = document.createElement("div");
    day.className = "day";
    day.innerText = d;
    daysRow.appendChild(day);
  });

  const firstDay = new Date(2026, index, 1).getDay();
  const totalDays = new Date(2026, index + 1, 0).getDate();

  for (let i = 0; i < firstDay; i++) {
    daysRow.appendChild(document.createElement("div"));
  }

  for (let d = 1; d <= totalDays; d++) {
    const date = document.createElement("div");
    date.className = "date";
    date.innerText = d.toString();
    daysRow.appendChild(date);
  }

  monthDiv.appendChild(daysRow);
  calendar.appendChild(monthDiv);
});
