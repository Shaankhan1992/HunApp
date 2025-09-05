// src/screens/Chat/ChatScreen.tsx
import React, { useState } from "react";
import { View, Text, TextInput, Button, FlatList, StyleSheet } from "react-native";
import PersonalMenuOverlay from "../Menu/PersonalMenuOverlay";
import BusinessMenuOverlay from "../Menu/BusinessMenuOverlay";

export default function ChatScreen() {
  const [mode, setMode] = useState<"personal" | "business">("personal");
  const [messagesPersonal, setMessagesPersonal] = useState<string[]>([]);
  const [messagesBusiness, setMessagesBusiness] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [menuVisible, setMenuVisible] = useState(false);

  const sendMessage = () => {
    if (!input) return;
    if (mode === "personal") setMessagesPersonal([...messagesPersonal, input]);
    else setMessagesBusiness([...messagesBusiness, input]);
    setInput("");
  };

  return (
    <View style={{ flex: 1 }}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>
          {mode === "personal" ? "Personal Chat" : "Business Chat"}
        </Text>

        {/* Menu Toggle */}
        <Button title="Menu" onPress={() => setMenuVisible(!menuVisible)} />

        {/* Mode Switch */}
        <Button
          title={mode === "personal" ? "Switch to Business" : "Switch to Personal"}
          onPress={() => setMode(mode === "personal" ? "business" : "personal")}
        />
      </View>

      {/* Menu Overlay */}
      {menuVisible &&
        (mode === "personal" ? (
          <PersonalMenuOverlay close={() => setMenuVisible(false)} />
        ) : (
          <BusinessMenuOverlay close={() => setMenuVisible(false)} />
        ))}

      {/* Messages List */}
      <FlatList
        data={mode === "personal" ? messagesPersonal : messagesBusiness}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View
            style={[
              styles.msg,
              { backgroundColor: mode === "personal" ? "#d1e7dd" : "#f8d7da" },
            ]}
          >
            <Text>{item}</Text>
          </View>
        )}
        style={{ flex: 1, padding: 10 }}
      />

      {/* Input */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Type message..."
          value={input}
          onChangeText={setInput}
        />
        <Button title="Send" onPress={sendMessage} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 60,
    backgroundColor: "#4e54c8",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 10,
  },
  headerText: { color: "#fff", fontSize: 18 },
  inputContainer: {
    flexDirection: "row",
    padding: 10,
    borderTopWidth: 1,
    borderColor: "#ccc",
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    marginRight: 10,
    borderRadius: 5,
    paddingHorizontal: 10,
  },
  msg: {
    padding: 10,
    marginVertical: 5,
    borderRadius: 5,
  },
});
