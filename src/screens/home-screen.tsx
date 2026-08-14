import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";

import { StandardView } from "@/components/ui/screen-containers/standard-view";
import { Link } from "expo-router";

export function HomeScreen() {
  const translateY = useSharedValue(-300);
  const scale = useSharedValue(1);

  useEffect(() => {
    // 1. Từ trên cao rơi xuống
    translateY.value = withSequence(
      withTiming(500, {
        duration: 900,
      }),

      // 2. Nảy lên giữa
      withSpring(100, {
        damping: 8,
        stiffness: 150,
      }),

      // 3. Nảy nhẹ lần nữa
      withSpring(180, {
        damping: 10,
        stiffness: 180,
      }),

      // 4. Về giữa
      withSpring(0, {
        damping: 12,
        stiffness: 180,
      }),
    );

    // Scale sau khi bounce xong
    scale.value = withSequence(
      withTiming(1, {
        duration: 1200,
      }),
      withTiming(1.5, {
        duration: 500,
      }),
    );
  }, []);

  const ballStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  return (
    <StandardView className="relative flex-1 overflow-hidden">
      <View className="absolute inset-0 items-center">
        <Animated.View style={[styles.ball, ballStyle]} />
      </View>

      <Link href="/(auth)/login">Login</Link>
    </StandardView>
  );
}

const styles = StyleSheet.create({
  ball: {
    backgroundColor: "#fecaca",
    borderRadius: 40,
    height: 80,
    marginTop: 40,
    width: 80,
  },
});
