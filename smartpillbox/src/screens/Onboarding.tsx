import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { setRole } from '../storage';
export default function Onboarding({ navigation }: any){
  const [sel,setSel]=useState<'patient'|'caregiver'|null>(null);
  const Option=({label,value}:{label:string;value:'patient'|'caregiver'})=>(
    <Pressable onPress={()=>setSel(value)} style={{padding:16,borderRadius:14,marginBottom:12,backgroundColor: sel===value?'#34c759':'#111',borderWidth:1,borderColor: sel===value?'#34c759':'#333'}}>
      <Text style={{color: sel===value?'black':'white',fontWeight:'700',fontSize:18}}>{label}</Text>
      <Text style={{color: sel===value?'black':'#aaa',marginTop:6,fontSize:14,lineHeight:20}}>
        {value==='patient'?'Take medications, get AI assistance, and track your health':'Manage schedules, monitor adherence, and view detailed reports'}
      </Text>
    </Pressable>
  );
  const save=async()=>{ if(!sel) return; await setRole(sel); navigation.reset({index:0,routes:[{name:'MainTabs'}]}); };
  return (
    <View style={{flex:1,backgroundColor:'black',padding:20,paddingTop:80}}>
      <View style={{alignItems:'center',marginBottom:40}}>
        <Text style={{fontSize:40,marginBottom:16}}>💊</Text>
        <Text style={{color:'white',fontSize:32,fontWeight:'800',marginBottom:8,textAlign:'center'}}>Smart Pill Box</Text>
        <Text style={{color:'#aaa',marginBottom:24,textAlign:'center',fontSize:16}}>Choose your role to personalize your experience</Text>
      </View>
      <Option label="I am a Patient" value="patient" />
      <Option label="I am a Caregiver" value="caregiver" />
      <Pressable onPress={save} disabled={!sel} style={{marginTop:32,padding:18,borderRadius:16,backgroundColor: sel?'#34c759':'#222'}}>
        <Text style={{color: sel?'black':'#666',textAlign:'center',fontWeight:'800',fontSize:16}}>Continue</Text>
      </Pressable>
    </View>
  );
}
