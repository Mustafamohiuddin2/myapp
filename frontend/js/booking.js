// booking.js
//
// Handles the "Book a Room" form on booking.html.

async function populateRoomSelect() {
  const select = document.getElementById("room-select");

  try {
    const rooms = await getRooms();

    rooms.forEach((room) => {
      const option = document.createElement("option");
      option.value = room.id;
      option.textContent = `${room.name} (capacity ${room.capacity})`;
      select.appendChild(option);
    });
  } catch (error) {
    const statusEl = document.getElementById("form-status");
    statusEl.textContent = "Could not load rooms: " + error.message;
    statusEl.className = "status-message error";
  }
}

async function handleBookingSubmit(event) {
  event.preventDefault();

  const statusEl = document.getElementById("form-status");

  const bookingData = {
    roomId: document.getElementById("room-select").value,
    clubName: document.getElementById("club-name").value.trim(),
    date: document.getElementById("date").value,
    startTime: document.getElementById("start-time").value,
    endTime: document.getElementById("end-time").value,
    purpose: document.getElementById("purpose").value.trim(),
  };

  // Simple client-side check
  if (bookingData.endTime <= bookingData.startTime) {
    statusEl.textContent = "End time must be after start time.";
    statusEl.className = "status-message error";
    return;
  }

  try {
    await createBooking(bookingData);
    statusEl.textContent = "Booking created! See it on the My Bookings page.";
    statusEl.className = "status-message success";
    event.target.reset();
  } catch (error) {
    statusEl.textContent = "Could not create booking: " + error.message;
    statusEl.className = "status-message error";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  populateRoomSelect();
  document
    .getElementById("booking-form")
    .addEventListener("submit", handleBookingSubmit);
});