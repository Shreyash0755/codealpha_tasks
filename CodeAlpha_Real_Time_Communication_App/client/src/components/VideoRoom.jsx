import { useEffect, useRef, useState } from "react";
import socket from "../socket";
import WhiteboardPanel from "./WhiteboardPanel";

import { signOut } from "firebase/auth";
import { auth } from "../firebase";

import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  Monitor,
  PenTool,
  Files,
  PhoneOff,
  Users,
  Copy,
  Check,
  LogOut,
  Upload,
} from "lucide-react";

const ICE_SERVERS = {
  iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
};

export default function VideoRoom({ roomId }) {
  const localVideoRef = useRef(null);
  const localStreamRef = useRef(null);
  const peersRef = useRef({});
  const fileInputRef = useRef(null);

  const [remoteStreams, setRemoteStreams] = useState([]);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [activePanel, setActivePanel] = useState("none");
  const [copied, setCopied] = useState(false);
  const [files, setFiles] = useState([]);

  

  useEffect(() => {
    let mounted = true;

    async function startMedia() {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      if (!mounted) return;

      localStreamRef.current = stream;
      localVideoRef.current.srcObject = stream;
    }

    startMedia();

    return () => {
      mounted = false;
      localStreamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  

  useEffect(() => {
  socket.emit("join-room", roomId);

  socket.on("all-users", (users) => {
    users.forEach((id) => {
      const peer = createPeer(id);
      peersRef.current[id] = peer;
    });
  });

  socket.on("user-joined", (id) => {
    const peer = createPeer(id);
    peersRef.current[id] = peer;
  });

  socket.on("signal", async ({ from, signal }) => {
    let peer = peersRef.current[from];

    if (!peer) {
      peer = createPeer(from);
      peersRef.current[from] = peer;
    }

    if (signal.type === "offer") {
      await peer.setRemoteDescription(signal);

      const answer = await peer.createAnswer();
      await peer.setLocalDescription(answer);

      socket.emit("signal", {
        to: from,
        signal: peer.localDescription,
      });
    }

    if (signal.type === "answer") {
      await peer.setRemoteDescription(signal);
    }

    if (signal.candidate) {
      await peer.addIceCandidate(signal.candidate);
    }
  });

  socket.on("user-left", (id) => {
    peersRef.current[id]?.close();
    delete peersRef.current[id];

    setRemoteStreams((prev) =>
      prev.filter((p) => p.id !== id)
    );
  });

  return () => socket.off();
}, [roomId]);


 

  function handleUserJoined(userId) {
    const peer = createPeer(userId, true);
    peersRef.current[userId] = peer;
  }

  async function handleSignal({ from, signal }) {
    let peer = peersRef.current[from];

    if (!peer) {
      peer = createPeer(from, false);
      peersRef.current[from] = peer;
    }

    if (signal.type === "offer") {
      await peer.setRemoteDescription(signal);

      const answer = await peer.createAnswer();
      await peer.setLocalDescription(answer);

      socket.emit("signal", {
        to: from,
        from: socket.id,
        signal: peer.localDescription,
      });
    }

    if (signal.type === "answer") {
      await peer.setRemoteDescription(signal);
    }

    if (signal.candidate) {
      await peer.addIceCandidate(signal.candidate);
    }
  }

  function handleFile(file) {
    setFiles((prev) => [...prev, file]);
  }

 

  function createPeer(userId, initiator) {
    const peer = new RTCPeerConnection(ICE_SERVERS);

    localStreamRef.current.getTracks().forEach((track) => {
      peer.addTrack(track, localStreamRef.current);
    });

    peer.onicecandidate = (e) => {
      if (e.candidate) {
        socket.emit("signal", {
          to: userId,
          from: socket.id,
          signal: { candidate: e.candidate },
        });
      }
    };

    peer.ontrack = (e) => {
      setRemoteStreams((prev) => {
        if (prev.find((p) => p.id === userId)) return prev;

        return [...prev, { id: userId, stream: e.streams[0] }];
      });
    };

    if (initiator) {
      peer.createOffer().then((offer) => {
        peer.setLocalDescription(offer);

        socket.emit("signal", {
          to: userId,
          from: socket.id,
          signal: offer,
        });
      });
    }

    return peer;
  }

 

  const toggleMic = () => {
    const track = localStreamRef.current.getAudioTracks()[0];
    track.enabled = !track.enabled;
    setIsMuted(!track.enabled);
  };

  const toggleVideo = () => {
    const track = localStreamRef.current.getVideoTracks()[0];
    track.enabled = !track.enabled;
    setIsVideoOff(!track.enabled);
  };

  const startScreenShare = async () => {
    const screen = await navigator.mediaDevices.getDisplayMedia({
      video: true,
    });

    const track = screen.getVideoTracks()[0];

    Object.values(peersRef.current).forEach((peer) => {
      const sender = peer
        .getSenders()
        .find((s) => s.track?.kind === "video");

      sender.replaceTrack(track);
    });

    localVideoRef.current.srcObject = screen;

    track.onended = () => {
      const cam = localStreamRef.current.getVideoTracks()[0];

      Object.values(peersRef.current).forEach((peer) => {
        const sender = peer
          .getSenders()
          .find((s) => s.track?.kind === "video");

        sender.replaceTrack(cam);
      });

      localVideoRef.current.srcObject = localStreamRef.current;
    };
  };

  

  const pickFile = () => fileInputRef.current.click();

  const sendFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      socket.emit("send-file", {
        roomId,
        name: file.name,
        data: reader.result,
      });
    };

    reader.readAsDataURL(file);
  };

 

  const handleLogout = async () => {
    Object.values(peersRef.current).forEach((p) => p.close());

    socket.disconnect();
    await signOut(auth);

    window.location.reload();
  };

  

  return (
    <div className="h-screen flex flex-col bg-gray-50">

      {/* HEADER */}
      <header className="h-16 bg-white border-b flex items-center justify-between px-6">

        <div className="flex gap-3 font-bold text-purple-600">
          📹 SyncBoard

          <button
            onClick={handleLogout}
            className="text-red-500 border px-2 py-1 rounded"
          >
            <LogOut size={14} /> Logout
          </button>
        </div>

        <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded">

          <Users size={14} />
          {roomId}

          <button
            onClick={() => {
              navigator.clipboard.writeText(roomId);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
          </button>

        </div>
      </header>

      {/* MAIN */}
      <div className="flex flex-1">

        {/* VIDEOS */}
        <div className="flex-1 grid grid-cols-2 gap-4 p-4">

          <VideoTile name="You" videoRef={localVideoRef} />

          {remoteStreams.map((p) => (
            <VideoTile key={p.id} name="Guest" stream={p.stream} />
          ))}

        </div>

        {/* SIDE */}
        {activePanel !== "none" && (
          <div className="w-[420px] border-l bg-white">

            {activePanel === "whiteboard" && <WhiteboardPanel />}

            {activePanel === "files" && (
              <div className="p-4">

                {files.map((f, i) => (
                  <a
                    key={i}
                    href={f.data}
                    download={f.name}
                    className="block border p-2 mb-2"
                  >
                    📄 {f.name}
                  </a>
                ))}

              </div>
            )}

          </div>
        )}

      </div>

      {/* CONTROLS */}
      <div className="h-20 bg-white border-t flex justify-center gap-4 items-center">

        <Control onClick={toggleMic} active={isMuted}>
          {isMuted ? <MicOff /> : <Mic />}
        </Control>

        <Control onClick={toggleVideo} active={isVideoOff}>
          {isVideoOff ? <VideoOff /> : <Video />}
        </Control>

        <Control onClick={startScreenShare}>
          <Monitor />
        </Control>

        <Control onClick={pickFile}>
          <Upload />
        </Control>

        <input
          ref={fileInputRef}
          type="file"
          hidden
          onChange={sendFile}
        />

        <Control
          active={activePanel === "whiteboard"}
          onClick={() =>
            setActivePanel(activePanel === "whiteboard" ? "none" : "whiteboard")
          }
        >
          <PenTool />
        </Control>

        <Control
          onClick={() =>
            setActivePanel(activePanel === "files" ? "none" : "files")
          }
        >
          <Files />
        </Control>

        <Control danger onClick={handleLogout}>
          <PhoneOff />
        </Control>

      </div>
    </div>
  );
}



function VideoTile({ name, videoRef, stream }) {
  const ref = useRef(null);

  useEffect(() => {
    if (stream && ref.current) {
      ref.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <div className="bg-gray-200 rounded relative">

      <video
        ref={videoRef || ref}
        autoPlay
        playsInline
        muted={!!videoRef}
        className="w-full h-full object-cover"
      />

      <span className="absolute bottom-2 left-2 bg-black text-white px-2 py-1 rounded text-xs">
        {name}
      </span>

    </div>
  );
}



function Control({ children, onClick, active, danger }) {
  return (
    <button
      onClick={onClick}
      className={`p-3 rounded-full ${
        danger
          ? "bg-red-500 text-white"
          : active
          ? "bg-purple-600 text-white"
          : "bg-gray-200"
      }`}
    >
      {children}
    </button>
  );
}
