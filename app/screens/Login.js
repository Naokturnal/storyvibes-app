import {useState} from 'react';import {View,Text,TextInput,Button} from 'react-native';import {supabase} from '../../lib/supabase';
export default function Login({navigation}){const[email,setEmail]=useState('');const[pw,setPw]=useState('');
async function go(){const{error}=await supabase.auth.signInWithPassword({email,password:pw});if(error)alert(error.message);else navigation.navigate('Home');}
return <View style={{padding:20}}><Text style={{fontSize:24}}>Login</Text>
<TextInput placeholder="Email" onChangeText={setEmail} style={{borderWidth:1,margin:10}}/>
<TextInput placeholder="Password" secureTextEntry onChangeText={setPw} style={{borderWidth:1,margin:10}}/>
<Button title="Login" onPress={go}/>
<Button title="Register" onPress={()=>navigation.navigate('Register')}/>
</View>}
