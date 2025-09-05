import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import SplashScreen from "../screens/SplashScreen";
import LoginScreen from "../screens/LoginScreen";
import SignupScreen from "../screens/SignupScreen";
import ForgotPasswordScreen from "../screens/ForgotPasswordScreen";
import HomeScreen from "../screens/HomeScreen";

// Personal
import PersonalHome from "../screens/Personal/PersonalHome";
import PersonalChatScreen from "../screens/Personal/PersonalChatScreen";
import PersonalMenuScreen from "../screens/Personal/PersonalMenuScreen";

// Business
import BusinessHome from "../screens/Business/BusinessHome";
import BusinessChatScreen from "../screens/Business/BusinessChatScreen";
import BusinessMenuScreen from "../screens/Business/BusinessMenuScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="Splash">
      <Stack.Screen
        name="Splash"
        component={SplashScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
      <Stack.Screen
        name="ForgotPassword"
        component={ForgotPasswordScreen}
        options={{ title: "Reset Password" }}
      />
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />

      {/* Personal Mode */}
      <Stack.Screen
        name="PersonalHome"
        component={PersonalHome}
        options={{ title: "Personal Mode" }}
      />
      <Stack.Screen name="PersonalChat" component={PersonalChatScreen} />
      <Stack.Screen name="PersonalMenu" component={PersonalMenuScreen} />

      {/* Business Mode */}
      <Stack.Screen
        name="BusinessHome"
        component={BusinessHome}
        options={{ title: "Business Mode" }}
      />
      <Stack.Screen name="BusinessChat" component={BusinessChatScreen} />
      <Stack.Screen name="BusinessMenu" component={BusinessMenuScreen} />
    </Stack.Navigator>
  );
}
