import { useEffect, useState } from "react";

export default function ProgressBar({ max, timer }) {
    const [progress, setProgress] = useState(timer);
    
      useEffect(() => {
        const intervalId = setInterval(() => {
          setProgress((prev) => prev - 10);
        }, 100);
        return () => clearInterval(intervalId);
      }, []);
    
  return <progress max={timer} value={progress}></progress>;
}