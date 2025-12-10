import { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";
import { supabase } from "../lib/supabase";
import { useRouter } from "expo-router";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert(error.message);
    } else {
      router.replace("/");
    }
  }

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 28 }}>Login</Text>

      <TextInput 
        placeholder="Email" 
        onChangeText={setEmail}
        style={{ borderWidth: 1, marginVertical: 10 }} 
      />

      <TextInput 
        placeholder="Password" 
        secureTextEntry
        onChangeText={setPassword}
        style={{ borderWidth: 1, marginVertical: 10 }} 
      />

      <Button title="Login" onPress={handleLogin} />

      <Button title="Register" onPress={() => router.push("/register")} />
    </View>
  );
}