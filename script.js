function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  const meridiem = hours > 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  hours = hours.toString().padStart(2, 0);
  const minutes = now.getMinutes().toString().padStart(2, 0);
  const seconds = now.getSeconds().toString().padStart(2, 0);

  const timeString = `${hours}: ${minutes}: ${seconds} ${meridiem}`;

  document.getElementById("clock").textContent = timeString;

  //Date
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const day = now.getDate();
  const month = monthNames[now.getMonth()];
  const year = now.getFullYear();
  const dateString = `${day} ${month} ${year}`;
  document.getElementById("date").textContent = dateString;
}
updateClock();
setInterval(updateClock, 1000);
