import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, Image, ScrollView, RefreshControl } from 'react-native';
import { fetchCounts, fetchStatus, snapshotUrl } from '../api';
export default function Dashboard(){
  const [counts,setCounts]=useState({c1:0,c2:0,c3:0,c4:0});
  const [tele,setTele]=useState<any>({ ok:false });
  const [imgUri,setImgUri]=useState<string|undefined>();
  const [refreshing,setRefreshing]=useState(false);
  const load=async()=>{ setCounts(await fetchCounts()); setTele(await fetchStatus()); setImgUri(snapshotUrl()); };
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
      <View style={{flexDirection:'row',marginBottom:12}}>
        <Card title="Comp 1" value={String(counts.c1||0)}/>
        <Card title="Comp 2" value={String(counts.c2||0)}/>
        <Card title="Comp 3" value={String(counts.c3||0)}/>
        <Card title="Comp 4" value={String(counts.c4||0)}/>
      </View>
      <View style={{flexDirection:'row',marginBottom:12}}>
        <Card title="Temperature" value={`${tele?.temperature??0} °C`}/>
        <Card title="Humidity" value={`${tele?.humidity??0} %`}/>
      </View>
      <View style={{backgroundColor:'#0f0f0f',borderRadius:16,padding:12,marginBottom:14}}>
        <Text style={{color:'#bbb',marginBottom:8}}>Camera</Text>
        <View style={{backgroundColor:'#1a1a1a',height:240,borderRadius:12,overflow:'hidden',justifyContent:'center',alignItems:'center'}}>
          {imgUri ? <Image source={{uri:imgUri}} style={{width:'100%',height:'100%'}}/> : <Text style={{color:'#666'}}>Pull to refresh snapshot</Text>}
        </View>
      </View>
      <View style={{backgroundColor:'#0f0f0f',borderRadius:16,padding:12}}>
        <Text style={{color:'#bbb'}}>Device</Text>
        <Text style={{color:'white',marginTop:6}}>Online: {String(!!tele?.ok)}</Text>
      </View>
    </ScrollView>
  );
}
