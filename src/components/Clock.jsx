import { useEffect, useState } from "react";
import { format } from "date-fns";

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="clock-container">
      <h1 className="clock-title">Dynamic Color Clock</h1>
      <div className="clock-card">
        <p className="date">{format(time, "EEEE, MMMM do, yyyy")}</p>
        <h2 className="time">{format(time, "hh:mm:ss a")}</h2>
      </div>
    </div>
  );
}

export default Clock;