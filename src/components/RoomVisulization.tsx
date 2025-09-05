import "./RoomVisualization.css";

export default function RoomVisualization() {
  const floors = 10;

  // Create room layout: floors 1–9 (10 rooms each), floor 10 (7 rooms)
  const roomsByFloor = Array.from({ length: floors }, (_, i) => {
    if (i === floors - 1) {
      return Array.from({ length: 7 }, (_, j) => `10-${j + 1}`);
    }
    return Array.from({ length: 10 }, (_, j) => `${i + 1}-${j + 1}`);
  });

  // Reverse so floor 10 is at top
  const reversedFloors = [...roomsByFloor].reverse();

  return (
    <div className="visualization-container">
      {/* Left hallway block */}
      <div className="hallway"></div>

      {/* Rooms floor by floor */}
      <div className="floors">
        {reversedFloors.map((floorRooms, floorIndex) => (
          <div key={floorIndex} className="floor-row">
            {floorRooms.map((room) => (
              <div key={room} className="room"></div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
