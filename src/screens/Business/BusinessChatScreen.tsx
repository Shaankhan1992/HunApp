import React, { useState, useEffect } from "react";
import { View, Text, TextInput, Button, FlatList, StyleSheet } from "react-native";
import { supabase } from "../../lib/supabase";
import UserSearch from "./UserSearch";
import ChatMessageItem from "./ChatMessageItem";
import PersonalMenuOverlay from "../Menu/PersonalMenuOverlay";
import BusinessMenuOverlay from "../Menu/BusinessMenuOverlay";

export default function ChatScreen() {
  const [mode, setMode] = useState<"personal" | "business">("personal");
  const [currentChatUser, setCurrentChatUser] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const [menuVisible, setMenuVisible] = useState(false);

  // Fetch messages when currentChatUser changes
  useEffect(() => {
    if (!currentChatUser) return;

    const fetchMessages = async () => {
      const { data, error } = await supabase
        .from("messages")
        .select("*")
        .eq("conversation_id", currentChatUser.conversation_id)
        .order("created_at", { ascending: true });
      if (!error) setMessages(data);
    };

    fetchMessages();

    // Realtime subscription
    const subscription = supabase
      .from(`messages:conversation_id=eq.${currentChatUser?.conversation_id}`)
      .on("INSERT", (payload) => {
        setMessages((prev) => [...prev, payload.new]);
      })
      .subscribe();

    return () => supabase.removeSubscription(subscription);
  }, [currentChatUser]);

  const sendMessage = async () => {
    if (!input || !currentChatUser) return;
    const { error } = await supabase.from("messages").insert({
      conversation_id: currentChatUser.conversation_id,
      sender_id: supabase.auth.user()?.id,
      text: input,
    });
    if (!error) setInput("");
  };

  return (
    <View style={{ flex: 1 }}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>{mode === "personal" ? "Personal Chat" : "Business Chat"}</Text>
        <View style={{ flexDirection: "row" }}>
          <Button
            title={mode === "personal" ? "Switch to Business" : "Switch to Personal"}
            onPress={() => {
              setMode(mode === "personal" ? "business" : "personal");
              setCurrentChatUser(null);
            }}
          />
          <Button title="Menu" onPress={() => setMenuVisible(!menuVisible)} />
        </View>
      </View>

      {menuVisible && (mode === "personal" ? <PersonalMenuOverlay close={() => setMenuVisible(false)} /> : <BusinessMenuOverlay close={() => setMenuVisible(false)} />)}

      {/* Search */}
      <UserSearch setCurrentChatUser={setCurrentChatUser} mode={mode} />

      {/* Messages */}
      {currentChatUser ? (
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ChatMessageItem item={item} />}
          style={{ flex: 1, padding: 10 }}
        />
      ) : (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <Text>Select a user to start chatting</Text>
        </View>
      )}

      {/* Input */}
      {currentChatUser && (
        <View style={styles.inputContainer}>
          <TextInput style={styles.input} placeholder="Type message..." value={input} onChangeText={setInput} />
          <Button title="Send" onPress={sendMessage} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { height: 60, backgroundColor: "#4e54c8", flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 10 },
  headerText: { color: "#fff", fontSize: 18 },
  inputContainer: { flexDirection: "row", padding: 10, borderTopWidth: 1, borderColor: "#ccc" },
  input: { flex: 1, borderWidth: 1, borderColor: "#ccc", marginRight: 10, borderRadius: 5, paddingHorizontal: 10 },
});
