import { Column, Row, Screen, Text } from "@still-react/react";
import { dayAndMonth, getForecast, weekday } from "./data.js";

/** A quarter of the screen: 400 x 240. */
export default async function Quadrant({ now }: { now: Date }) {
  const forecast = await getForecast();

  return (
    <Screen padding={16}>
      <Column flex={1} justify="space-between">
        <Column>
          <Text size="xlarge" weight={700}>{weekday(now)}</Text>
          <Text>{dayAndMonth(now)}</Text>
        </Column>
        <Row align="end" justify="space-between">
          <Text size="mega" weight={700}>{forecast.now}°</Text>
          <Column align="end">
            <Text>High {forecast.high}°</Text>
            <Text>Low {forecast.low}°</Text>
          </Column>
        </Row>
      </Column>
    </Screen>
  );
}
