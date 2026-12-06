function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

async function renderBookings() {
  const container = document.getElementById("bookings-list");
  const bookings = await getBookings();
  const rooms = await getRooms();

  if (bookings.length === 0) {
    container.innerHTML = "<p>No bookings yet. Go book a room!</p>";
    return;
  }

  // Turn room ids into room names
  const roomNames = {};
  rooms.forEach((room) => (roomNames[room.id] = room.name));

  container.innerHTML = bookings
    .map(
      (b) => `
      <div class="booking-item">
        <div>
          <strong>${escapeHtml(roomNames[b.roomId] || b.roomId)}</strong>
          &mdash; ${escapeHtml(b.clubName)}<br />
          ${escapeHtml(b.date)}, ${escapeHtml(b.startTime)} - ${escapeHtml(b.endTime)}<br />
          <em>${escapeHtml(b.purpose || "No purpose given")}</em>
        </div>
        <button data-id="${escapeHtml(b.id)}">Cancel</button>
      </div>`
    )
    .join("");

  // Make every Cancel button work
  container.querySelectorAll("button[data-id]").forEach((button) => {
    button.addEventListener("click", () => handleCancelClick(button.dataset.id));
  });
}

async function handleCancelClick(bookingId) {
  await deleteBooking(bookingId);
  renderBookings(); // redraw the list
}

document.addEventListener("DOMContentLoaded", renderBookings);