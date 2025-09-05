// App.js
import { useState } from 'react'
import BookingForm from "./components/BookingForm";
import RoomVisualization from "./components/RoomVisulization";
import { resetBookings, generateRandom } from "./api/bookingApi";
import './App.css'

function App() {
  const refresh = () => window.location.reload();

  return (
    <div className="p-6 flex flex-col items-center">
      {/* Heading */}
      <h1 className="text-xl font-bold mb-6">Room Booking System</h1>

      {/* Top controls */}
      <div className="flex space-x-4 mb-6">
        {/* Input for no of rooms */}
        <BookingForm onBooked={refresh} />

        {/* Buttons */}
        <button
          onClick={async () => {
            const confirmReset = window.confirm("Are you sure you want to reset?");
            if (confirmReset) {
              await resetBookings();
              refresh();
            }
          }}
          className="border px-6 py-3 rounded hover:bg-gray-200"
        >
          Reset
        </button>
        <button
          onClick={async () => {
            await generateRandom();
            refresh();
          }}
          className="border px-6 py-3 rounded hover:bg-gray-200"
        >
          Random
        </button>
      </div>

      {/* Room Grid */}
      <div className="mt-4">
        <RoomVisualization />
      </div>
    </div>
  );
}

export default App;
