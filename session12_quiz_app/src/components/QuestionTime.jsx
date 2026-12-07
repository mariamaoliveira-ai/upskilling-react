import { useEffect, useState } from 'react';

export default function QuestionTime({ timeout, onTimeout, paused }) {
  const [timeLeft, setTimeLeft] = useState(timeout);

  useEffect(() => {
    if (paused) return;
    const timeoutId = setTimeout(onTimeout, timeLeft);
    return () => clearTimeout(timeoutId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, onTimeout]);

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => Math.max(prev - 100, 0));
    }, 100);
    return () => clearInterval(interval);
  }, [paused]);

  return <progress value={timeLeft} max={timeout} id="question-time" />;
}
