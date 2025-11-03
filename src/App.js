import React, { useState, useEffect } from "react";

function TimerApp() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>⏰ Jam Sekarang</h1>
      <h2>{time}</h2>
    </div>
  );
}

export default TimerApp;
