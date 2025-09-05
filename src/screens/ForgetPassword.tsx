import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";

export default function ForgotPassword({ navigation }: any) {
  const [email, setEmail] = useState("");

  const handleReset = () => {
    if (!email) {
      Alert.alert("Error", "Please enter your email address");
      return;
    }
    // TODO: Supabase integration
    Alert.alert("Success", `Password reset link sent to ${email}`);
    navigation.navigate("Login");
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Forgot Password</Text>

      <TextInput
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 10,
          borderRadius: 8,
          width: "80%",
          marginBottom: 20,
        }}
        placeholder="Enter your email"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <Button title="Send Reset Link" onPress={handleReset} />

      <View style={{ marginTop: 20 }}>
        <Button title="Back to Login" onPress={() => navigation.navigate("Login")} />
      </View>
    </View>
  );
}
