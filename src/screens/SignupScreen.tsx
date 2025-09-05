import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function SignupScreen({ navigation }: any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signup = () => {
    // Dummy signup
    navigation.replace("Chat");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>HunApp Signup</Text>
      <TextInput placeholder="Email" style={styles.input} value={email} onChangeText={setEmail}/>
      <TextInput placeholder="Password" secureTextEntry style={styles.input} value={password} onChangeText={setPassword}/>
      <Button title="Signup" onPress={signup}/>
      <Button title="Login" onPress={()=>navigation.navigate("Login")}/>
    </View>
  )
}

const styles = StyleSheet.create({
  container:{flex:1, justifyContent:"center", padding:20},
  title:{fontSize:24, fontWeight:"bold", marginBottom:20, textAlign:"center"},
  input:{borderWidth:1, borderColor:"#ccc", padding:10, marginBottom:10, borderRadius:10}
})
