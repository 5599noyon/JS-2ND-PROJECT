// Countdown Script
document.addEventListener("DOMContentLoaded", () => {
  const banner = document.getElementById("offer");
  const statusBadge = document.getElementById("status");

  // Set deadline here (example: 3 days from now)
  const deadlineAttr = banner.dataset.deadline;
  let deadline = deadlineAttr ? new Date(deadlineAttr) : new Date();
  if (!deadlineAttr) {
    deadline.setDate(deadline.getDate() + 3); // default: +3 days
  }

  // Elements for time units
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minsEl = document.getElementById("mins");
  const secsEl = document.getElementById("secs");

  function updateCountdown() {
    const now = new Date();
    const diff = deadline - now;

    if (diff <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minsEl.textContent = "00";
      secsEl.textContent = "00";
      statusBadge.textContent = "Expired";
      clearInterval(timer);
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    daysEl.textContent = String(days).padStart(2, "0");
    hoursEl.textContent = String(hours).padStart(2, "0");
    minsEl.textContent = String(mins).padStart(2, "0");
    secsEl.textContent = String(secs).padStart(2, "0");
  }

  // Initial call and interval
  updateCountdown();
  const timer = setInterval(updateCountdown, 1000);
});
