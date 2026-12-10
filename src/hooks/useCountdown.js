import { useEffect, useState } from "react";

function parseBirthdayDate(value) {
  if (!value) return null;

  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return new Date(`${value}T00:00:00+05:30`);
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function useCountdown(birthdayDate) {
  const targetDate = parseBirthdayDate(birthdayDate);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (!targetDate) {
    return {
      configured: false,
      unlocked: false,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      remaining: 0,
    };
  }

  const remaining = Math.max(0, targetDate.getTime() - now);
  const totalSeconds = Math.floor(remaining / 1000);

  return {
    configured: true,
    unlocked: remaining === 0,
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    remaining,
  };
}
