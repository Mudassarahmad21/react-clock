import { useEffect, useState } from "react";
import "../styles/digitalClock.css";

const DigitalClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // cleanup to prevent memory leaks
    return () => clearInterval(intervalId);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className="clock-container" aria-label="Digital Clock">
      <span className="clock-time">{formatTime(time)}</span>
    </div>
  );
};

export default DigitalClock;
