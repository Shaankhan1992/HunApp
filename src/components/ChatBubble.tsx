import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface ChatBubbleProps {
  message: string;
  isOwnMessage: boolean; // true if sent by current user
}

export default function ChatBubble({ message, isOwnMessage }: ChatBubbleProps) {
  return (
    <View
      style={[
        styles.bubble,
        isOwnMessage ? styles.ownBubble : styles.otherBubble,
      ]}
    >
      <Text style={isOwnMessage ? styles.ownText : styles.otherText}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    maxWidth: "80%",
    padding: 10,
    borderRadius: 15,
    marginVertical: 5,
  },
  ownBubble: {
    backgroundColor: "#4e54c8",
    alignSelf: "flex-end",
    borderTopRightRadius: 0,
  },
  otherBubble: {
    backgroundColor: "#e0e0e0",
    alignSelf: "flex-start",
    borderTopLeftRadius: 0,
  },
  ownText: { color: "#fff" },
  otherText: { color: "#000" },
});
