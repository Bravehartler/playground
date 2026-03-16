import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { resetAndNavigate } from './navigation';
// import type { BottomTabBarProps } from "@react-navigation/bottom-tabs/lib/typescript/src/types";

const CustomTabBar: React.FC<any> = ({ state, navigation }) => {
  const renderTab = (
    route: (typeof state.routes)[number],
    index: number,
    isFocused: boolean,
    isBot = false,
  ) => {
    return (
      <View key={route.key} style={[styles.tabWrapper]}>
        {isFocused ? (
          <View style={styles.activeCircle}>
            <Text>{route.key}</Text>
          </View>
        ) : (
          <TouchableOpacity
            onPress={() => {
              resetAndNavigate(0, route.name);
            }}
            style={styles.iconButton}
          >
            <Text>({route.key})</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };
  return (
    <View style={styles.outerTabBar}>
      <View style={styles.tabBar}>
        <TouchableOpacity
          onPress={() => {
            resetAndNavigate(0, 'Home');
          }}
          style={styles.logoContainer}
        ><Text>Home</Text></TouchableOpacity>
        <View style={styles.tabsContainer}>
          <View style={{ flex: 1, alignItems: 'center' }}></View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  safeArea: {},
  outerTabBar: {
    width: 128,
  },
  tabBar: {
    flex: 1,
    width: 120,
    paddingTop: 20,
    paddingBottom: 80,

    backgroundColor: '#fff',
    borderTopRightRadius: 24,
    borderBottomRightRadius: 24,
    borderTopLeftRadius: 1,
    borderBottomLeftRadius: 1,
    // paddingVertical: 16,
    alignItems: 'center',
    // Removed fixed height
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 88,
    height: 88,
  },
  tabsContainer: {
    flex: 1,
    alignItems: 'center',
    width: '100%',
    marginTop: 72,
  },
  iconButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 88 + 8 * 2,
    height: 88 + 8 * 2,
    borderRadius: '50%',
  },
  activeCircle: {
    width: 88 + 8 * 2,
    height: 88 + 8 * 2,
    borderRadius: '50%',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    right: -36, // Half of width, so it sticks out
    zIndex: 20, // High z-index but lower than material tab bar
    borderWidth: 8, // Thicker border
    borderColor: 'blue', // Match the tab bar background for the cutout effect
  },
  tabWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    position: 'relative',
    overflow: 'visible', // Allow the active circle to overflow
  },
});

export default CustomTabBar;
