import React from "react";
import { View, Button, StyleSheet, Text } from "react-native";

export default function BusinessHome({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Business Home</Text>
      <Button title="Dashboard" onPress={() => navigation.navigate("BusinessDashboard")} />
      <Button title="Products" onPress={() => navigation.navigate("BusinessProducts")} />
      <Button title="Chat" onPress={() => navigation.navigate("Chat")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
});
