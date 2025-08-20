// 1. Get references to the DOM elements for displaying the countdown values
const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

// 2. Format a time value to always have two digits (e.g., 09 instead of 9)
function formatTime(time) {
  // 2.1 If time is less than 10, add a leading zero
  return time < 10 ? `0${time}` : time;
}

// 3. Calculate and update the countdown values in the DOM
function updateCountdown(deadline) {
  // 3.1 Get the current date and time
  const currentTime = new Date();

  // 3.2 Calculate the difference in milliseconds between deadline and now
  const timeDifference = deadline - currentTime;

  // 3.3 Calculate days, hours, minutes, and seconds remaining
  const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeDifference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((timeDifference / (1000 * 60)) % 60);
  const seconds = Math.floor((timeDifference / 1000) % 60);

  // 3.4 Update the DOM elements with the formatted values
  daysElement.textContent = formatTime(days);
  hoursElement.textContent = formatTime(hours);
  minutesElement.textContent = formatTime(minutes);
  secondsElement.textContent = formatTime(seconds);
}

// 4. Start the countdown and update every second
function startCountdown(targetDate) {
  // 4.1 Call updateCountdown every 1000 milliseconds (1 second)
  setInterval(() => {
    updateCountdown(targetDate);
  }, 1000);
}

// 5. Set the target date for the countdown (change as needed)
const targetDate = new Date("August 31, 2025 00:00:00 GMT+0530");

// 6. Start the countdown
startCountdown(targetDate);
