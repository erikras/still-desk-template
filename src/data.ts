import { PLACE } from "./place.js";

interface OpenMeteo {
  current: { temperature_2m: number };
  hourly: { time: string[]; temperature_2m: number[] };
}

/** The next 24 hours from open-meteo.com, which is free and needs no key. */
export async function getForecast() {
  const query = new URLSearchParams({
    latitude: String(PLACE.latitude),
    longitude: String(PLACE.longitude),
    timezone: PLACE.timezone,
    current: "temperature_2m",
    hourly: "temperature_2m",
    forecast_hours: "24",
  });
  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${query}`);
  // An error here is fine: your display keeps the last good version, and
  // Still Cloud shows you this message.
  if (!response.ok) throw new Error(`Open-Meteo answered ${response.status}`);

  const { current, hourly } = (await response.json()) as OpenMeteo;
  return {
    now: Math.round(current.temperature_2m),
    high: Math.round(Math.max(...hourly.temperature_2m)),
    low: Math.round(Math.min(...hourly.temperature_2m)),
    // The times are local and have no zone, so read them as they are.
    hours: hourly.time.map(
      (time, hour) => [new Date(`${time}Z`), hourly.temperature_2m[hour]] as [Date, number],
    ),
  };
}

export function weekday(date: Date): string {
  return date.toLocaleDateString("en-GB", { weekday: "long", timeZone: PLACE.timezone });
}

export function dayAndMonth(date: Date): string {
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    timeZone: PLACE.timezone,
  });
}
