import { useRef, useState, useEffect } from "react";
import {
  Pencil,
  Eraser,
  Square,
  Circle,
  Type,
  Undo,
  Redo,
  Trash2,
} from "lucide-react";

const WhiteboardPanel = () => {
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);

  const [drawing, setDrawing] = useState(false);
  const [tool, setTool] = useState("pen");
  const [color, setColor] = useState("#6366f1");
  const [history, setHistory] = useState([]);
  const [redoStack, setRedoStack] = useState([]);

  const startPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const ctx = canvas.getContext("2d");
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 3;
    ctx.strokeStyle = color;

    ctxRef.current = ctx;
  }, []);

  useEffect(() => {
    if (ctxRef.current) {
      ctxRef.current.strokeStyle = color;
    }
  }, [color]);


  const saveHistory = () => {
    setHistory((prev) => [
      ...prev,
      canvasRef.current.toDataURL(),
    ]);
    setRedoStack([]);
  };

  
  const startDrawing = (e) => {
    saveHistory();

    setDrawing(true);
    startPos.current = getPos(e);

    if (tool === "pen" || tool === "eraser") {
      ctxRef.current.beginPath();
      ctxRef.current.moveTo(
        startPos.current.x,
        startPos.current.y
      );
    }
  };

  const draw = (e) => {
    if (!drawing) return;

    const { x, y } = getPos(e);

    if (tool === "pen") {
      ctxRef.current.strokeStyle = color;
      ctxRef.current.lineTo(x, y);
      ctxRef.current.stroke();
    }

    if (tool === "eraser") {
      ctxRef.current.clearRect(x - 8, y - 8, 16, 16);
    }
  };

  const stopDrawing = (e) => {
    if (!drawing) return;

    setDrawing(false);

    const { x, y } = getPos(e);
    const { x: sx, y: sy } = startPos.current;

    if (tool === "rectangle") {
      ctxRef.current.strokeRect(
        sx,
        sy,
        x - sx,
        y - sy
      );
    }

    if (tool === "circle") {
      const radius = Math.hypot(x - sx, y - sy);

      ctxRef.current.beginPath();
      ctxRef.current.arc(sx, sy, radius, 0, Math.PI * 2);
      ctxRef.current.stroke();
    }
  };

  
  const getPos = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();

    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  
  const undo = () => {
    if (history.length === 0) return;

    const last = history[history.length - 1];

    setHistory((prev) => prev.slice(0, -1));
    setRedoStack((r) => [
      ...r,
      canvasRef.current.toDataURL(),
    ]);

    const img = new Image();
    img.src = last;

    img.onload = () => {
      ctxRef.current.clearRect(
        0,
        0,
        canvasRef.current.width,
        canvasRef.current.height
      );

      ctxRef.current.drawImage(img, 0, 0);
    };
  };

  
  const redo = () => {
    if (redoStack.length === 0) return;

    const next = redoStack[redoStack.length - 1];

    setRedoStack((r) => r.slice(0, -1));
    setHistory((h) => [
      ...h,
      canvasRef.current.toDataURL(),
    ]);

    const img = new Image();
    img.src = next;

    img.onload = () => {
      ctxRef.current.clearRect(
        0,
        0,
        canvasRef.current.width,
        canvasRef.current.height
      );

      ctxRef.current.drawImage(img, 0, 0);
    };
  };

  
  const clearBoard = () => {
    saveHistory();

    ctxRef.current.clearRect(
      0,
      0,
      canvasRef.current.width,
      canvasRef.current.height
    );
  };

  
  const tools = [
    { id: "pen", icon: Pencil },
    { id: "eraser", icon: Eraser },
    { id: "rectangle", icon: Square },
    { id: "circle", icon: Circle },
    { id: "text", icon: Type },
  ];

  const colors = [
    "#6366f1",
    "#a855f7",
    "#ef4444",
    "#22c55e",
    "#f59e0b",
    "#1e293b",
  ];

  
  return (
    <div className="h-full flex flex-col bg-white">

      {/* Toolbar */}
      <div className="p-4 border-b flex items-center justify-between">

        {/* Tools */}
        <div className="flex gap-1">
          {tools.map((t) => (
            <button
              key={t.id}
              onClick={() => setTool(t.id)}
              className={`p-2 rounded-lg transition ${
                tool === t.id
                  ? "bg-purple-600 text-white"
                  : "hover:bg-gray-200"
              }`}
            >
              <t.icon size={18} />
            </button>
          ))}
        </div>

        {/* Colors */}
        <div className="flex gap-2">
          {colors.map((c) => (
            <button
              key={c}
              onClick={() => setColor(c)}
              className={`w-6 h-6 rounded-full ${
                color === c
                  ? "ring-2 ring-purple-600"
                  : ""
              }`}
              style={{ background: c }}
            />
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-1">
          <button
            onClick={undo}
            className="p-2 rounded-lg hover:bg-gray-200"
          >
            <Undo size={18} />
          </button>

          <button
            onClick={redo}
            className="p-2 rounded-lg hover:bg-gray-200"
          >
            <Redo size={18} />
          </button>

          <button
            onClick={clearBoard}
            className="p-2 rounded-lg hover:bg-gray-200"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div className="flex-1 m-4 rounded-xl border-2 border-dashed border-gray-300 overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-full cursor-crosshair"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
        />
      </div>
    </div>
  );
};

export default WhiteboardPanel;
