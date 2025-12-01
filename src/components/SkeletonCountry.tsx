import React, { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';

export default function SkeletonCountry() {
  const opacity = useSharedValue(0.5);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(withTiming(1, { duration: 1000 }), withTiming(0.5, { duration: 1000 })),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View style={animatedStyle} className="flex-1 m-2 bg-gray-100 rounded-lg h-40 p-3 items-center justify-center border border-gray-200">
      <View className="w-24 h-16 bg-gray-300 rounded-sm mb-2" />
      <View className="w-28 h-4 bg-gray-300 rounded mb-2" />
      <View className="w-20 h-3 bg-gray-300 rounded" />
    </Animated.View>
  );
}
