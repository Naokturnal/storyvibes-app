import { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";
import { supabase } from "../lib/supabase";
import { useRouter } from "expo-router";

export default function Register() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleRegister() {
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) alert(error.message);
    else {
      alert("Check your email for confirmation!");
      router.replace("/login");
    }
  }

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 28 }}>Register</Text>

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

      <Button title="Register" onPress={handleRegister} />
    </View>
  );
}
