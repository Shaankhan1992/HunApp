import React from "react";
import { View, Text, Button, Image } from "react-native";

export default function Splash({ navigation }: any) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Image
        source={require("../../assets/logo.png")}
        style={{ width: 100, height: 100, marginBottom: 20 }}
      />
      <Text style={{ fontSize: 28, fontWeight: "bold", marginBottom: 40 }}>HunApp</Text>
      <Button title="Login" onPress={() => navigation.navigate("Login")} />
      <Button title="Sign Up" onPress={() => navigation.navigate("Signup")} />
    </View>
  );
}
