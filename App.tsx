import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import EmiScreen from "./src/screens/EmiScreen";
import LeadsScreen from "./src/screens/LeadsScreen";

type TabParamList = {
  EMI: undefined;
  Leads: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator>
          <Tab.Screen name="EMI" component={EmiScreen} options={{ title: "EMI Calculator" }} />
          <Tab.Screen name="Leads" component={LeadsScreen} options={{ title: "Lead Tracker" }} />
        </Tab.Navigator>
        <StatusBar style="dark" />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
