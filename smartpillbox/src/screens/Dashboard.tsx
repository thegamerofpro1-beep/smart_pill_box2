import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, Image, ScrollView, RefreshControl } from 'react-native';
import { fetchCounts, fetchStatus, snapshotUrl } from '../api';
import { getMedicationNames, getRole, MedicationNames } from '../storage';
export default function Dashboard(){
  const [counts,setCounts]=useState({c1:0,c2:0,c3:0,c4:0});
  const [tele,setTele]=useState<any>({ ok:false });
  const [imgUri,setImgUri]=useState<string|undefined>();
  const [refreshing,setRefreshing]=useState(false);
  const [medicationNames,setMedicationNames]=useState<MedicationNames>({});
  const [userRole,setUserRole]=useState<'patient'|'caregiver'|null>(null);
  const load=async()=>{ 
    try {
      // Load medication names and user role (always available)
      setMedicationNames(await getMedicationNames());
      setUserRole(await getRole());
      
      // Try to fetch device data with fallbacks
      try {
        const countsData = await fetchCounts();
        setCounts(countsData || {c1:0,c2:0,c3:0,c4:0});
      } catch (error) {
        console.log('Device offline - using mock data for counts');
        setCounts({c1:3,c2:7,c3:2,c4:5}); // Demo data when device unavailable
      }
      
      try {
        const statusData = await fetchStatus();
        setTele(statusData || { ok:false, temperature:22, humidity:45 });
      } catch (error) {
        console.log('Device offline - using mock data for telemetry');
        setTele({ ok:false, temperature:22, humidity:45 }); // Demo data
      }
      
      try {
        setImgUri(snapshotUrl());
      } catch (error) {
        console.log('Camera unavailable');
        setImgUri(undefined);
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    }
  };
  useEffect(()=>{ load(); },[]);
  const onRefresh=useCallback(async()=>{ setRefreshing(true); await load(); setRefreshing(false); },[]);
  const Card=({title,value}:{title:string;value:string})=>(
    <View style={{backgroundColor:'#111',padding:14,borderRadius:14,marginRight:12,minWidth:130}}>
      <Text style={{color:'#aaa'}}>{title}</Text>
      <Text style={{color:'white',fontSize:24,fontWeight:'800'}}>{value}</Text>
    </View>
  );
  return (
    <ScrollView style={{flex:1,backgroundColor:'black'}} contentContainerStyle={{padding:16}} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#34c759"/>}>
      <Text style={{color:'white',fontSize:26,fontWeight:'800',marginBottom:12}}>Dashboard</Text>
      <View style={{flexDirection:'row',flexWrap:'wrap',marginBottom:12}}>
        <Card title={medicationNames['1'] || 'Med 1'} value={String(counts.c1||0)}/>
        <Card title={medicationNames['2'] || 'Med 2'} value={String(counts.c2||0)}/>
      </View>
      <View style={{flexDirection:'row',flexWrap:'wrap',marginBottom:12}}>
        <Card title={medicationNames['3'] || 'Med 3'} value={String(counts.c3||0)}/>
        <Card title={medicationNames['4'] || 'Med 4'} value={String(counts.c4||0)}/>
      </View>
      <View style={{flexDirection:'row',marginBottom:12}}>
        <Card title="Temperature" value={`${tele?.temperature??0} °C`}/>
        <Card title="Humidity" value={`${tele?.humidity??0} %`}/>
      </View>
      <View style={{backgroundColor:'#0f0f0f',borderRadius:16,padding:12,marginBottom:14}}>
        <Text style={{color:'#bbb',marginBottom:8}}>Camera Feed</Text>
        <View style={{backgroundColor:'#1a1a1a',height:240,borderRadius:12,overflow:'hidden',justifyContent:'center',alignItems:'center'}}>
          {imgUri ? (
            <Image source={{uri:imgUri}} style={{width:'100%',height:'100%'}} onError={() => setImgUri(undefined)} />
          ) : (
            <View style={{alignItems:'center'}}>
              <Text style={{color:'#666',fontSize:40,marginBottom:8}}>📷</Text>
              <Text style={{color:'#666',textAlign:'center'}}>Camera offline{"\n"}Pull to refresh</Text>
            </View>
          )}
        </View>
      </View>
      <View style={{backgroundColor:'#0f0f0f',borderRadius:16,padding:12}}>
        <Text style={{color:'#bbb'}}>Device Status</Text>
        <View style={{flexDirection:'row',alignItems:'center',marginTop:6}}>
          <View style={{
            width:8,
            height:8,
            borderRadius:4,
            backgroundColor: tele?.ok ? '#34c759' : '#ff5555',
            marginRight:8
          }} />
          <Text style={{color:'white'}}>{tele?.ok ? 'Online' : 'Offline (Demo Mode)'}</Text>
        </View>
        {!tele?.ok && (
          <Text style={{color:'#666',fontSize:12,marginTop:4}}>Showing simulated data for demonstration</Text>
        )}
      </View>
    </ScrollView>
  );
}
