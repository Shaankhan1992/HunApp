import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Button, StyleSheet } from "react-native";
import { supabase } from "../../lib/supabase";

export default function PersonalGroupsScreen() {
  const [groups, setGroups] = useState<any[]>([]);

  useEffect(() => {
    const fetchGroups = async () => {
      const { data } = await supabase.from("groups").select("*").order("created_at", { ascending: false });
      if (data) setGroups(data);
    };
    fetchGroups();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Groups</Text>
      <FlatList
        data={groups}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.group}>
            <Text>{item.name}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  group: { padding: 10, borderBottomWidth: 1, borderColor: "#ccc" },
});
