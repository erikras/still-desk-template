import { AreaChart, Column, Row, Screen, Text } from "@still-react/react";
import { dayAndMonth, getForecast, weekday } from "./data.js";

/** The top or bottom half of the screen: 800 x 240. */
export default async function HalfHorizontal({ now }: { now: Date }) {
  const forecast = await getForecast();

  return (
    <Screen padding={16}>
      <Row flex={1} minHeight={0} gap={24}>
        <Column width={256} justify="space-between">
          <Column>
            <Text size="xlarge" weight={700}>{weekday(now)}</Text>
            <Text>{dayAndMonth(now)}</Text>
          </Column>
          <Text size="mega" weight={700}>{forecast.now}°</Text>
        </Column>
        <Column flex={1}>
          <AreaChart data={forecast.hours} />
        </Column>
      </Row>
    </Screen>
  );
}
