import {useEffect,useState} from 'react';import {View,Text,FlatList} from 'react-native';import {supabase} from '../../lib/supabase';
export default function Home(){const[data,setData]=useState([]);
async function load(){const{data,error}=await supabase.from('stories').select('id,title,synopsis,cover_url');if(!error)setData(data);}
useEffect(()=>{load();},[]);
return <View style={{padding:20,backgroundColor:'#87CEFA',height:'100%'}}>
<Text style={{fontSize:24}}>Stories</Text>
<FlatList data={data} keyExtractor={i=>i.id} renderItem={({item})=><Text>{item.title}</Text>} />
</View>}
