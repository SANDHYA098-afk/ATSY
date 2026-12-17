import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { colors } from '../colors';

const SIZE = 120;
const THICKNESS = 12;
const RADIUS = (SIZE - THICKNESS) / 2;
const LENGTH = 2 * Math.PI * RADIUS; // the distance around the circle

// A circle that fills up to the percentage. percent is null when unknown.
export default function ProgressRing({ percent }) {
  const filled = (LENGTH * (percent ?? 0)) / 100;
  const circle = {
    cx: SIZE / 2,
    cy: SIZE / 2,
    r: RADIUS,
    strokeWidth: THICKNESS,
    fill: 'none',
  };

  return (
    <View style={styles.container}>
      <Svg width={SIZE} height={SIZE} style={styles.ring}>
        <Circle {...circle} stroke={colors.primaryLight} />
        {/* Draws a line as long as "filled", then a gap. */}
        <Circle
          {...circle}
          stroke={colors.accent}
          strokeDasharray={[filled, LENGTH]}
        />
      </Svg>
      <Text style={styles.text}>{percent === null ? '-' : `${percent}%`}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    height: SIZE,
    justifyContent: 'center',
    width: SIZE,
  },
  ring: {
    position: 'absolute',
    transform: [{ rotate: '-90deg' }], // so it starts from the top
  },
  text: { color: colors.text, fontSize: 26, fontWeight: 'bold' },
});
