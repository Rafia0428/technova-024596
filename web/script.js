// Show current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Live clock in header
function updateClock() {
  const now = new Date();
  document.getElementById("clock").textContent = now.toLocaleString();
}
setInterval(updateClock, 1000);
updateClock();

// Dark Mode button
document.getElementById("darkBtn").addEventListener("click", function() {
  document.body.classList.toggle("dark");
});

// Contact form validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;
  let msg = document.getElementById("msg");

  if (name === "" || email === "" || message === "") {
    msg.textContent = "Please fill all fields!";
    msg.style.color = "red";
  } else {
    msg.textContent = "Thank you " + name + "! Your message has been sent.";
    msg.style.color = "green";
    document.getElementById("contactForm").reset();
  }
});
