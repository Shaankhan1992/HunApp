import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, Image } from "react-native";
import { supabase } from "../../lib/supabase";

export default function PersonalStoriesScreen() {
  const [stories, setStories] = useState<any[]>([]);

  useEffect(() => {
    const fetchStories = async () => {
      const { data } = await supabase.from("stories").select("*").order("created_at", { ascending: false });
      if (data) setStories(data);
    };
    fetchStories();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Stories</Text>
      <FlatList
        data={stories}
        horizontal
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.story}>
            <Image source={{ uri: item.media_url }} style={{ width: 80, height: 80, borderRadius: 40 }} />
            <Text>{item.user_id}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  story: { alignItems: "center", marginRight: 10 },
});
