import { useCalendar } from "@still-react/cloud";
import { Column, Divider, Row, Screen, Text } from "@still-react/react";
import { Agenda } from "./Agenda.js";
import { dayAndMonth, getForecast, weekday } from "./data.js";

/** The left or right half of the screen: 400 x 480. */
export default async function HalfVertical({ now }: { now: Date }) {
  const events = await useCalendar();
  const forecast = await getForecast();

  return (
    <Screen padding={16} gap={16}>
      <Row align="end" justify="space-between">
        <Column>
          <Text size="xlarge" weight={700}>{weekday(now)}</Text>
          <Text>{dayAndMonth(now)}</Text>
        </Column>
        <Text size="xxxlarge" weight={700}>{forecast.now}°</Text>
      </Row>
      <Divider />
      <Column flex={1} minHeight={0}>
        <Agenda events={events} max={5} />
      </Column>
    </Screen>
  );
}
