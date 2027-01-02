document.addEventListener("DOMContentLoaded", function () {
  const message = document.getElementById("message");
  if (message) {
    message.textContent = "Today is " + new Date().toDateString() + ".";
  }
});