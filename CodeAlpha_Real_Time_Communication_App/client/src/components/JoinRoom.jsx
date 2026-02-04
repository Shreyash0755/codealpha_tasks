import { useState } from "react";

function JoinRoom({ onJoin }) {
  const [roomCode, setRoomCode] = useState("");

  const handleJoin = () => {
    if (!roomCode.trim()) {
      alert("Please enter a room code");
      return;
    }
    onJoin(roomCode.trim());
  };

  const createRoom = () => {
    // simple random room code
    const code =
      Math.random().toString(36).substring(2, 5).toUpperCase() +
      "-" +
      Math.floor(100 + Math.random() * 900);

    onJoin(code);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      {/* Logo */}
      <div className="flex items-center gap-3 mb-4">
        <div className="bg-purple-600 text-white p-3 rounded-xl">
          📹
        </div>
        <h1 className="text-2xl font-bold text-purple-600">
          SyncBoard
        </h1>
      </div>

      <p className="text-gray-500 mb-8 text-center">
        Join an existing room or create a new one
      </p>

      {/* Card */}
      <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-8">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Room Code
        </label>

        <div className="flex items-center border rounded-lg px-3 py-2 mb-5">
          <span className="mr-2 text-gray-400">👤</span>
          <input
            type="text"
            placeholder="Enter room code (e.g. ABC-123)"
            value={roomCode}
            onChange={(e) => setRoomCode(e.target.value)}
            className="w-full outline-none text-gray-700"
          />
        </div>

        <button
          onClick={handleJoin}
          className="w-full bg-purple-500 hover:bg-purple-600 text-white py-3 rounded-xl font-semibold transition"
        >
          🎥 Join Room
        </button>

        {/* OR divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="mx-4 text-sm text-gray-400">OR</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        <button
          onClick={createRoom}
          className="w-full bg-gray-100 hover:bg-gray-200 py-3 rounded-xl font-semibold transition"
        >
          ＋ Create New Room
        </button>
      </div>

      <p className="text-sm text-gray-500 mt-6 text-center max-w-sm">
        Your room code will be generated automatically when you create a new room
      </p>
    </div>
  );
}

export default JoinRoom;
