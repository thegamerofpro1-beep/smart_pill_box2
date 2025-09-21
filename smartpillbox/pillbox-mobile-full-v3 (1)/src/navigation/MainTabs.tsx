import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Dashboard from '../screens/Dashboard';
import Schedules from '../screens/Schedules';
import Settings from '../screens/Settings';
const Tab = createBottomTabNavigator();
export default function MainTabs(){
  return (
    <Tab.Navigator screenOptions={{ headerShown:false, tabBarStyle:{ backgroundColor:'#0b0b0b' }, tabBarActiveTintColor:'#34c759' }}>
      <Tab.Screen name="Dashboard" component={Dashboard} />
      <Tab.Screen name="Schedules" component={Schedules} />
      <Tab.Screen name="Settings" component={Settings} />
    </Tab.Navigator>
  );
}
