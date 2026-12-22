import { useCalendar } from "@still-react/cloud";
import { AreaChart, Column, Divider, Row, Screen, Text } from "@still-react/react";
import { Agenda } from "./Agenda.js";
import { dayAndMonth, getForecast, weekday } from "./data.js";
import { PLACE } from "./place.js";

/** The whole screen. `now` is the time of this render. */
export default async function Dashboard({ now }: { now: Date }) {
  const events = await useCalendar();
  const forecast = await getForecast();

  return (
    <Screen padding={24} gap={16}>
      <Row align="end" justify="space-between">
        <Column>
          <Text size="xxlarge" weight={700}>{weekday(now)}</Text>
          <Text size="large">{dayAndMonth(now)}</Text>
        </Column>
        <Row align="end" gap={16}>
          <Column align="end">
            <Text>High {forecast.high}°</Text>
            <Text>Low {forecast.low}°</Text>
          </Column>
          <Text size="mega" weight={700}>{forecast.now}°</Text>
        </Row>
      </Row>
      <Divider />
      <Row flex={1} minHeight={0} gap={24}>
        <Column flex={1} gap={8}>
          <Text>{PLACE.name}, next 24 hours</Text>
          <AreaChart data={forecast.hours} />
        </Column>
        <Column width={288} gap={16}>
          <Text>Today</Text>
          <Agenda events={events} max={4} />
        </Column>
      </Row>
    </Screen>
  );
}
