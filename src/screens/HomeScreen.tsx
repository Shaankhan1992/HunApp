import React, { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const [mode, setMode] = useState<"Personal"|"Business">("Personal");

  const toggleMode = () => setMode(prev => prev==="Personal"?"Business":"Personal");

  return (
    <View style={[styles.container, {backgroundColor: mode==="Personal"?"#d0f0ff":"#fff4d0"}]}>
      <View style={styles.header}>
        <Text style={styles.headerText}>{mode} Home</Text>
        <Button title="Switch" onPress={toggleMode}/>
      </View>
      <Button title={`${mode} Chat`} onPress={() => navigation.navigate(mode==="Personal"?"PersonalChat":"BusinessChat")}/>
      <Button title={`${mode} Menu`} onPress={() => navigation.navigate(mode==="Personal"?"PersonalMenu":"BusinessMenu")}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1, padding:20},
  header:{flexDirection:"row", justifyContent:"space-between", alignItems:"center", marginBottom:20},
  headerText:{fontSize:24, fontWeight:"bold"}
});
