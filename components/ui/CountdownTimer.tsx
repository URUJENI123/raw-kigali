// RAW KIGALI - Countdown Timer Component
// Countdown timer for limited drops

import { useEffect, useState } from 'react';
import { getTimeUntil } from '@/lib/utils';

interface CountdownTimerProps {
  targetDate: Date | string;
  onComplete?: () => void;
}

export function CountdownTimer({ targetDate, onComplete }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const updateTimer = () => {
      const time = getTimeUntil(targetDate);

      if (time.total <= 0) {
        setIsComplete(true);
        onComplete?.();
      } else {
        setTimeLeft({
          days: time.days,
          hours: time.hours,
          minutes: time.minutes,
          seconds: time.seconds,
        });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [targetDate, onComplete]);

  if (isComplete) {
    return (
      <div className="text-center">
        <p className="text-[#F7F4EF] font-bold text-2xl tracking-widest">
          Drop is Live!
        </p>
      </div>
    );
  }

  return (
    <div className="flex justify-center gap-4">
      <div className="text-center">
        <div className="bg-[#2B2D5E] text-[#F7F4EF] rounded-lg p-4 min-w-20">
          <p className="text-3xl font-bold">{String(timeLeft.days).padStart(2, '0')}</p>
          <p className="text-xs font-light tracking-widest mt-1">Days</p>
        </div>
      </div>

      <div className="text-center">
        <div className="bg-[#2B2D5E] text-[#F7F4EF] rounded-lg p-4 min-w-20">
          <p className="text-3xl font-bold">{String(timeLeft.hours).padStart(2, '0')}</p>
          <p className="text-xs font-light tracking-widest mt-1">Hours</p>
        </div>
      </div>

      <div className="text-center">
        <div className="bg-[#2B2D5E] text-[#F7F4EF] rounded-lg p-4 min-w-20">
          <p className="text-3xl font-bold">{String(timeLeft.minutes).padStart(2, '0')}</p>
          <p className="text-xs font-light tracking-widest mt-1">Minutes</p>
        </div>
      </div>

      <div className="text-center">
        <div className="bg-[#2B2D5E] text-[#F7F4EF] rounded-lg p-4 min-w-20">
          <p className="text-3xl font-bold">{String(timeLeft.seconds).padStart(2, '0')}</p>
          <p className="text-xs font-light tracking-widest mt-1">Seconds</p>
        </div>
      </div>
    </div>
  );
}

export default CountdownTimer;
