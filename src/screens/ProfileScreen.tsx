import React from 'react';
import { View, Text, Button } from 'react-native';
import { supabase } from '../../App';

export default function ProfileScreen({ navigation }) {
  const signOut = async () => { await supabase.auth.signOut(); navigation.replace('Auth'); };
  return (
    <View style={{ flex:1, alignItems:'center', justifyContent:'center' }}>
      <Text>Profile / Business Page</Text>
      <Button title='Sign Out' onPress={signOut} />
    </View>
  );
}
