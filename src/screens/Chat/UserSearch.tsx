import React from "react";
import { View, TextInput, FlatList, TouchableOpacity, Text, StyleSheet } from "react-native";

interface Props {
  searchText: string;
  onChangeText: (text: string) => void;
  results: any[];
  onSelectUser: (user: any) => void;
}

export default function UserSearch({ searchText, onChangeText, results, onSelectUser }: Props) {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Search user by username..."
        value={searchText}
        onChangeText={onChangeText}
      />
      {results.length > 0 && (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => onSelectUser(item)} style={styles.item}>
              <Text>{item.username}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 10, borderBottomWidth: 1, borderColor: "#ccc" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 5, paddingHorizontal: 10, height: 40 },
  item: { padding: 10, borderBottomWidth: 1, borderColor: "#eee" },
});
