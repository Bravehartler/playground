import { navigate, navigationRef } from "./navigation";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import React from "react";
import CustomTabBar from "./CustomTabBar";
import Home from "../Screens/Home/Home";

const Tab = createBottomTabNavigator();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer ref={navigationRef}>
      <Tab.Navigator
        tabBar={(props: any) => <CustomTabBar {...props} />}
        screenOptions={{ headerShown: false, tabBarPosition: "left" }}
      >
        <Tab.Screen name={"Home"} component={Home} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
