document.addEventListener("DOMContentLoaded", function () {
  const message = document.getElementById("message");
  const today = new Date().toDateString();

  message.textContent =
    "Today is " + today + ". View and manage laboratory schedules.";
});
