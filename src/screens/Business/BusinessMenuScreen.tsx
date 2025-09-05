import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function BusinessMenuScreen({ close }: any) {
  return (
    <View style={styles.overlay}>
      <Text style={styles.title}>Business Menu</Text>
      <Button title="Dashboard" onPress={() => alert("Go to Dashboard")} />
      <Button title="Products" onPress={() => alert("Go to Products")} />
      <Button title="Orders" onPress={() => alert("Go to Orders")} />
      <Button title="Messages" onPress={() => alert("Go to Messages")} />
      <Button title="Close Menu" onPress={close} />
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: { backgroundColor: "#fff", padding: 20, borderBottomWidth: 1, borderColor: "#ccc" },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
});
