import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import { supabase } from '../../App';

export default function AuthScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) navigation.replace('Main');
    });
    return () => subscription.unsubscribe();
  }, []);
  const signIn = async () => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) alert(error.message);
  };
  const signUp = async () => {
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) alert(error.message);
    else alert('Check your email to confirm!');
  };
  return (
    <View style={{ flex:1, alignItems:'center', justifyContent:'center', padding:16 }}>
      <Text style={{ fontSize:24, fontWeight:'600', marginBottom:12 }}>HunApp</Text>
      <TextInput placeholder='Email' autoCapitalize='none' value={email} onChangeText={setEmail} style={{ width:'100%', borderWidth:1, padding:12, marginBottom:8 }} />
      <TextInput placeholder='Password' secureTextEntry value={password} onChangeText={setPassword} style={{ width:'100%', borderWidth:1, padding:12, marginBottom:8 }} />
      <Button title='Sign In' onPress={signIn} />
      <View style={{ height:8 }} />
      <Button title='Sign Up' onPress={signUp} />
    </View>
  );
}
