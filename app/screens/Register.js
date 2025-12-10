import {useState} from 'react';import {View,Text,TextInput,Button} from 'react-native';import {supabase} from '../../lib/supabase';
export default function Register({navigation}){const[email,setEmail]=useState('');const[pw,setPw]=useState('');
async function go(){const{data,error}=await supabase.auth.signUp({email,password:pw});
if(error)alert(error.message);else navigation.navigate('Login');}
return <View style={{padding:20}}><Text style={{fontSize:24}}>Register</Text>
<TextInput placeholder="Email" onChangeText={setEmail} style={{borderWidth:1,margin:10}}/>
<TextInput placeholder="Password" secureTextEntry onChangeText={setPw} style={{borderWidth:1,margin:10}}/>
<Button title="Register" onPress={go}/>
</View>}
