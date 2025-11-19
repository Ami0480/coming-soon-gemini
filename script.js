// Function to format numbers with a leading zero if needed
function formatTime(t) {
  return t < 10 ? "0" + t : t;
}

// Set the launch date (e.g., 30 days from now)
// Note: Month is 0-indexed (0 = Jan, 10 = Nov, etc.)
const launchDate = new Date();
launchDate.setDate(launchDate.getDate() + 30); // Set 30 days from today

// Get HTML elements for display
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const messageEl = document.getElementById("message");
const countdownEl = document.getElementById("countdown");

function updateCountdown() {
  const now = new Date().getTime();
  const distance = launchDate.getTime() - now;

  // Time calculations for days, hours, minutes and seconds
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // Update the HTML elements
  daysEl.innerHTML = formatTime(days);
  hoursEl.innerHTML = formatTime(hours);
  minutesEl.innerHTML = formatTime(minutes);
  secondsEl.innerHTML = formatTime(seconds);

  // If the countdown is finished, display a message
  if (distance < 0) {
    clearInterval(countdownInterval);
    countdownEl.innerHTML = "<h1>WE ARE LIVE!</h1>";
    countdownEl.style.color = "#007bff";
    countdownEl.style.fontSize = "2em";
    messageEl.innerHTML = "";
  }
}

// Run the updateCountdown function immediately on load
updateCountdown();

// Update the countdown every 1 second
const countdownInterval = setInterval(updateCountdown, 1000);

// --- Form Submission Handling ---
const form = document.getElementById("subscribe-form");
form.addEventListener("submit", function (e) {
  e.preventDefault(); // Prevents the page from refreshing

  const emailInput = document.getElementById("email-input");
  const email = emailInput.value;

  // Simple console log for demonstration
  console.log("Subscription attempt for email:", email);

  // Display a success message on the page
  messageEl.innerHTML = `Thank you! We will notify you at **${email}** when we launch.`;
  messageEl.style.color = "green";

  // Clear the input field
  emailInput.value = "";

  // In a real application, you would send this email to a server here (e.g., using fetch() or an AJAX request).
});
