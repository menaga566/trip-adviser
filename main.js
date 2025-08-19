document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const destination = document.getElementById("destination").value.trim();
  const people = parseInt(document.getElementById("people").value);
  const checkin = new Date(document.getElementById("checkin").value);
  const checkout = new Date(document.getElementById("checkout").value);

  if (checkout <= checkin) {
    alert("Checkout date must be after check-in date.");
    return;
  }

  // Simulate a successful submission
  document.getElementById("confirmationMessage").innerText =
    `Thank you, ${name}! Your trip to ${destination} for ${people} people has been booked. We’ve sent a confirmation to ${email}.`;

  document.getElementById("bookingForm").reset();
});
