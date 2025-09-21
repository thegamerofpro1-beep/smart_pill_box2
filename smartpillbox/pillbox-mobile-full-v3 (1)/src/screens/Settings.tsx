
import React from 'react';
import { View, Text, Pressable, Alert } from 'react-native';
import { clearRole, getRole } from '../storage';

export default function Settings(){
  const showRole = async ()=>{ const r = await getRole(); Alert.alert('Role', r ?? 'not set'); };
  const reset = async ()=>{ await clearRole(); Alert.alert('Reset', 'Restart the app to see onboarding again.'); };
  return (
    <View style={{ flex:1, backgroundColor:'black', padding:16 }}>
      <Text style={{ color:'white', fontSize:20, fontWeight:'700', marginBottom:12 }}>Settings</Text>
      <Pressable onPress={showRole} style={{ backgroundColor:'#111', padding:14, borderRadius:12, marginBottom:10 }}>
        <Text style={{ color:'white' }}>Show current role</Text>
      </Pressable>
      <Pressable onPress={reset} style={{ backgroundColor:'#111', padding:14, borderRadius:12 }}>
        <Text style={{ color:'#ff5555' }}>Reset onboarding</Text>
      </Pressable>
    </View>
  );
}
