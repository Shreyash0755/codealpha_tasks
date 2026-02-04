import { useRef, useEffect, useState } from "react";
import socket from "../socket";

function FileShare({ roomId }) {
  const fileRef = useRef();
  const [status, setStatus] = useState("");

  useEffect(() => {
    socket.on("file-meta", (meta) => {
      setStatus(`Receiving: ${meta.name}`);
    });

    socket.on("file-end", () => {
      setStatus("File received successfully");
    });

    return () => {
      socket.off("file-meta");
      socket.off("file-end");
    };
  }, []);

  const sendFile = () => {
    const file = fileRef.current.files[0];
    if (!file) return;

    socket.emit("file-meta", {
      roomId,
      meta: { name: file.name, size: file.size }
    });

    const reader = new FileReader();
    reader.onload = () => {
      socket.emit("file-chunk", {
        roomId,
        chunk: reader.result
      });
      socket.emit("file-end", roomId);
      setStatus("File sent");
    };
    reader.readAsArrayBuffer(file);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h3 className="font-semibold mb-2">File Sharing</h3>

      <input type="file" ref={fileRef} className="mb-3" />

      <button
        onClick={sendFile}
        className="bg-green-500 text-white px-3 py-1 rounded"
      >
        Send File
      </button>

      {status && (
        <p className="text-sm text-gray-600 mt-2">{status}</p>
      )}
    </div>
  );
}

export default FileShare;
