import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface Props {
  message: string;
  isOwn: boolean;
}

export default function ChatMessageItem({ message, isOwn }: Props) {
  return (
    <View style={[styles.container, isOwn ? styles.own : styles.other]}>
      <Text style={{ color: isOwn ? "#fff" : "#000" }}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    marginVertical: 5,
    maxWidth: "80%",
    borderRadius: 10,
  },
  own: {
    backgroundColor: "#4e54c8",
    alignSelf: "flex-end",
  },
  other: {
    backgroundColor: "#f1f0f0",
    alignSelf: "flex-start",
  },
});
