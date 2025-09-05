import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function PersonalHome({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Personal Home</Text>
      <Button title="Go to Feed" onPress={() => navigation.navigate("PersonalFeed")} />
      <Button title="Go to Stories" onPress={() => navigation.navigate("PersonalStories")} />
      <Button title="Go to Groups" onPress={() => navigation.navigate("PersonalGroups")} />
      <Button title="Go to Chat" onPress={() => navigation.navigate("Chat")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
});
