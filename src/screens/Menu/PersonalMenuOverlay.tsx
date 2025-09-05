// src/screens/Chat/PersonalMenuOverlay.tsx
import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function PersonalMenuOverlay({ close }: any) {
  return (
    <View style={styles.overlay}>
      <Text style={styles.title}>Personal Menu</Text>
      <Button title="Profile" onPress={() => alert("Go to Profile")} />
      <Button title="Feed" onPress={() => alert("Go to Feed")} />
      <Button title="Stories" onPress={() => alert("Go to Stories")} />
      <Button title="Groups" onPress={() => alert("Go to Groups")} />
      <Button title="Close Menu" onPress={close} />
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    backgroundColor: "#fff",
    padding: 20,
    borderBottomWidth: 1,
    borderColor: "#ccc",
  },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
});
