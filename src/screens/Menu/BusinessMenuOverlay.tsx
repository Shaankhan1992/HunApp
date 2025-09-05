import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";

interface Props {
  close: () => void;
}

export default function BusinessMenuOverlay({ close }: Props) {
  return (
    <View style={styles.overlay}>
      <Text style={styles.title}>Business Menu</Text>
      <ScrollView>
        <TouchableOpacity style={styles.option} onPress={() => alert("Go to Dashboard")}>
          <Text style={styles.optionText}>Dashboard</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option} onPress={() => alert("Go to Products")}>
          <Text style={styles.optionText}>Products</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option} onPress={() => alert("Go to Orders")}>
          <Text style={styles.optionText}>Orders</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option} onPress={() => alert("Go to Messages")}>
          <Text style={styles.optionText}>Messages</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option} onPress={close}>
          <Text style={styles.optionText}>Close Menu</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 60,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#ffffffee",
    padding: 20,
    zIndex: 999,
  },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  option: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  optionText: { fontSize: 16 },
});
