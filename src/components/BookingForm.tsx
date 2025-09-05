import { useState } from "react";
import { bookRooms } from "../api/bookingApi";

export default function BookingForm({ onBooked }: { onBooked: () => void }) {
  const [guest, setGuest] = useState("");
  const [rooms, setRooms] = useState(1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await bookRooms(guest, rooms);
      onBooked();
    } catch (err: any) {
      alert(err.response?.data?.message || "Booking failed");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-gray-100 rounded">
      <input
        type="text"
        placeholder="Guest Name"
        value={guest}
        onChange={(e) => setGuest(e.target.value)}
        className="border p-2 m-2"
        required
      />
      <input
        type="number"
        min={1}
        max={5}
        value={rooms}
        onChange={(e) => setRooms(Number(e.target.value))}
        className="border p-2 m-2"
      />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Book
      </button>
    </form>
  );
}
