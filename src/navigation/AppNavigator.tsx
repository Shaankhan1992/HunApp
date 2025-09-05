import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Screens
import SplashScreen from "../screens/SplashScreen";
import LoginScreen from "../screens/Auth/LoginScreen";
import SignupScreen from "../screens/Auth/SignupScreen";
import ChatScreen from "../screens/Chat/ChatScreen";
import PersonalHome from "../screens/Personal/PersonalHome";
import PersonalGroupsScreen from "../screens/Groups/PersonalGroupsScreen";
import PersonalFeedScreen from "../screens/Feed/PersonalFeedScreen";
import PersonalStoriesScreen from "../screens/Feed/PersonalStoriesScreen";
import BusinessHome from "../screens/Business/BusinessHome";
import BusinessDashboardScreen from "../screens/Business/BusinessDashboardScreen";
import BusinessProductsScreen from "../screens/Business/BusinessProductsScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash">
        <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: "Login" }} />
        <Stack.Screen name="Signup" component={SignupScreen} options={{ title: "Sign Up" }} />
        <Stack.Screen name="Chat" component={ChatScreen} options={{ headerShown: false }} />
        <Stack.Screen name="PersonalHome" component={PersonalHome} />
        <Stack.Screen name="PersonalGroups" component={PersonalGroupsScreen} />
        <Stack.Screen name="PersonalFeed" component={PersonalFeedScreen} />
        <Stack.Screen name="PersonalStories" component={PersonalStoriesScreen} />
        <Stack.Screen name="BusinessHome" component={BusinessHome} />
        <Stack.Screen name="BusinessDashboard" component={BusinessDashboardScreen} />
        <Stack.Screen name="BusinessProducts" component={BusinessProductsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
