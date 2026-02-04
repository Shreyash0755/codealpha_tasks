import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";

import Landing from "./Landing";
import Login from "./Login";
import Signup from "./Signup";
import JoinRoom from "../components/JoinRoom";
import VideoRoom from "../components/VideoRoom";

function Home() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // UI State
  const [page, setPage] = useState("landing"); 
  // landing | login | signup | join | room

  const [roomId, setRoomId] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);

      if (currentUser) {
        setPage("join"); // ✅ Auto go to join after login
      } else {
        setPage("landing");
      }
    });

    return () => unsub();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (page === "landing") {
    return (
      <Landing
        onStart={() => setPage("login")}
        onSignIn={() => setPage("login")}
      />
    );
  }

  if (page === "login") {
    return (
      <Login
        onSignup={() => setPage("signup")}
        onSuccess={() => setPage("join")} // ✅ redirect
      />
    );
  }

  if (page === "signup") {
    return (
      <Signup
        onLogin={() => setPage("login")}
        onSuccess={() => setPage("join")} // ✅ redirect
      />
    );
  }

 
  if (page === "join" && user && !roomId) {
    return (
      <JoinRoom
        onJoin={(id) => {
          setRoomId(id);
          setPage("room");
        }}
      />
    );
  }


  if (page === "room" && user && roomId) {
    return <VideoRoom roomId={roomId} />;
  }

  return null;
}

export default Home;
