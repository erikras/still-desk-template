import type { CalendarEvent } from "@still-react/cloud";
import { Column, Row, Text } from "@still-react/react";

/** Keeps each event to one line. */
function shorten(text: string, max = 24): string {
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
}

/** Today's events. With none, or no calendar yet, it says so. */
export function Agenda({ events, max }: { events: readonly CalendarEvent[]; max: number }) {
  if (events.length === 0) {
    return (
      <Column gap={8}>
        <Text size="large" weight={700}>Nothing planned</Text>
        <Text>Connect a calendar in Still Cloud to see your day here.</Text>
      </Column>
    );
  }
  return (
    <Column gap={16}>
      {events.slice(0, max).map((event) => (
        <Row key={`${event.time} ${event.title}`} gap={16}>
          <Text width={56} weight={700}>{event.time}</Text>
          <Column>
            <Text>{shorten(event.title)}</Text>
            {event.detail ? <Text>{shorten(event.detail)}</Text> : null}
          </Column>
        </Row>
      ))}
    </Column>
  );
}
