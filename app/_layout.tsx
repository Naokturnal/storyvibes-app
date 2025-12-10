import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { supabase } from "../lib/supabase";

export default function Layout() {
  const router = useRouter();
  const segments = useSegments();

  // Check session Supabase
  useEffect(() => {
    async function checkSession() {
      const { data } = await supabase.auth.getSession();

      if (!data.session) {
        // user belum login → redirect ke login
        router.replace("/login");
      } else {
        // user sudah login → redirect ke home
        router.replace("/");
      }
    }

    checkSession();
  }, []);

  return <Stack screenOptions={{ headerShown: false }} />;
}
 