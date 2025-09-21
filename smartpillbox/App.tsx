
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Onboarding from './src/screens/Onboarding';
import MainTabs from './src/navigation/MainTabs';
import { getRole } from './src/storage';

const Stack = createNativeStackNavigator();

export default function App(){
  const [initial,setInitial] = useState<'Onboarding'|'MainTabs'|null>(null);
  useEffect(()=>{ (async()=>{ const r=await getRole(); setInitial(r?'MainTabs':'Onboarding'); })(); },[]);
  if(!initial) return null;
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown:false }} initialRouteName={initial}>
        <Stack.Screen name="Onboarding" component={Onboarding} />
        <Stack.Screen name="MainTabs" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
