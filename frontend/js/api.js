async function handleResponse(response) {
  let data = null;
  try {
    data = await response.json();
  } catch (e) {}

  if (!response.ok) {
    throw new Error((data && data.error) || "Request failed");
  }
  return data;
}

async function getRooms() {
  const response = await fetch("/api/rooms");
  return await handleResponse(response);
}

async function getRoomById(id) {
  const response = await fetch(`/api/rooms/${id}`);
  return await handleResponse(response);
}

async function getBookings() {
  const response = await fetch("/api/bookings");
  return await handleResponse(response);
}

async function createBooking(bookingData) {
  const response = await fetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bookingData),
  });
  return await handleResponse(response);
}

async function deleteBooking(id) {
  const response = await fetch(`/api/bookings/${id}`, { method: "DELETE" });
  return await handleResponse(response);
}