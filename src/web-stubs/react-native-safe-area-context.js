// Web-compatible stub for react-native-safe-area-context
import React from 'react';
import { View } from 'react-native';

export const SafeAreaProvider = ({ children }) => React.createElement(View, { style: { flex: 1 } }, children);
export const SafeAreaView = ({ children, style }) => React.createElement(View, { style }, children);
export const SafeAreaConsumer = ({ children }) => children({ top: 0, right: 0, bottom: 0, left: 0 });
export const useSafeAreaInsets = () => ({ top: 0, right: 0, bottom: 0, left: 0 });
export const useSafeAreaFrame = () => ({ x: 0, y: 0, width: window.innerWidth, height: window.innerHeight });
export const SafeAreaInsetsContext = React.createContext({ top: 0, right: 0, bottom: 0, left: 0 });
export const SafeAreaFrameContext = React.createContext({ x: 0, y: 0, width: 0, height: 0 });
export const initialWindowMetrics = null;
export default { SafeAreaProvider, SafeAreaView, SafeAreaConsumer, useSafeAreaInsets, useSafeAreaFrame };
