// Stage 2: Bookings API
//
//   GET    /api/bookings       -> return the full list of bookings
//   POST   /api/bookings       -> create a new booking, save it to bookings.json
//   DELETE /api/bookings/:id   -> remove a booking by id

const express = require("express");
const router = express.Router();
const { readData, writeData } = require("../utils/jsonStore");

// GET /api/bookings
router.get("/", (req, res) => {
  const bookings = readData("bookings.json");
  res.json(bookings);
});

// POST /api/bookings
router.post("/", (req, res) => {
  // 1. Read the fields from the request body
  const { roomId, clubName, date, startTime, endTime, purpose } = req.body;

  // 2. Validate required fields (purpose is optional)
  if (!roomId || !clubName || !date || !startTime || !endTime) {
    return res.status(400).json({
      error: "roomId, clubName, date, startTime and endTime are required",
    });
  }

  // The room must exist
  const rooms = readData("rooms.json");
  if (!rooms.some((r) => r.id === roomId)) {
    return res.status(400).json({ error: "That room does not exist" });
  }

  // End time must be after start time
  if (endTime <= startTime) {
    return res.status(400).json({ error: "End time must be after start time" });
  }

  // 3. Read the current bookings
  const bookings = readData("bookings.json");

  // Stretch goal: block double-booking (same room, same date, overlapping times)
  const conflict = bookings.find(
    (b) =>
      b.roomId === roomId &&
      b.date === date &&
      startTime < b.endTime &&
      endTime > b.startTime
  );
  if (conflict) {
    return res.status(409).json({
      error: `That room is already booked from ${conflict.startTime} to ${conflict.endTime} on ${date}`,
    });
  }

  // 4. Create the new booking with a unique id
  const newBooking = {
    id: Date.now().toString(),
    roomId,
    clubName: String(clubName).trim(),
    date,
    startTime,
    endTime,
    purpose: purpose ? String(purpose).trim() : "",
  };

  // 5. Save it
  bookings.push(newBooking);
  writeData("bookings.json", bookings);

  // 6. Send back the new booking
  res.status(201).json(newBooking);
});

// DELETE /api/bookings/:id
router.delete("/:id", (req, res) => {
  const bookings = readData("bookings.json");
  const remaining = bookings.filter((b) => b.id !== req.params.id);

  if (remaining.length === bookings.length) {
    return res.status(404).json({ error: "Booking not found" });
  }

  writeData("bookings.json", remaining);
  res.status(200).json({ message: "Booking canceled" });
});

module.exports = router;