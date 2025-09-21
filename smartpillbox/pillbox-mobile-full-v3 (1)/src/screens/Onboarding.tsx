import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { setRole } from '../storage';
export default function Onboarding({ navigation }: any){
  const [sel,setSel]=useState<'patient'|'caregiver'|null>(null);
  const Option=({label,value}:{label:string;value:'patient'|'caregiver'})=>(
    <Pressable onPress={()=>setSel(value)} style={{padding:16,borderRadius:14,marginBottom:12,backgroundColor: sel===value?'#34c759':'#111',borderWidth:1,borderColor: sel===value?'#34c759':'#333'}}>
      <Text style={{color: sel===value?'black':'white',fontWeight:'700'}}>{label}</Text>
      <Text style={{color: sel===value?'black':'#aaa',marginTop:4,fontSize:12}}>{value==='patient'?'Use on owner phone':'Use if you supervise schedules'}</Text>
    </Pressable>
  );
  const save=async()=>{ if(!sel) return; await setRole(sel); navigation.reset({index:0,routes:[{name:'MainTabs'}]}); };
  return (
    <View style={{flex:1,backgroundColor:'black',padding:20,paddingTop:60}}>
      <Text style={{color:'white',fontSize:28,fontWeight:'800',marginBottom:8}}>Smart Pill Box</Text>
      <Text style={{color:'#aaa',marginBottom:24}}>Choose your role to tailor the app.</Text>
      <Option label="I am a Patient" value="patient" />
      <Option label="I am a Caregiver" value="caregiver" />
      <Pressable onPress={save} disabled={!sel} style={{marginTop:16,padding:14,borderRadius:12,backgroundColor: sel?'#34c759':'#222'}}>
        <Text style={{color: sel?'black':'#666',textAlign:'center',fontWeight:'800'}}>Continue</Text>
      </Pressable>
    </View>
  );
}
