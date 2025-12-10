import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { supabase } from "../lib/supabase";

const { width } = Dimensions.get("window");
const logo = require("../assets/images/logo.png"); // sesuaikan path logo

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    try {
      setLoading(true);
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        alert(error.message);
      } else {
        router.replace("/");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="light-content" />
      <View style={styles.outer}>
        <View style={styles.phoneFrame}>
          {/* Status bar mock */}
          <View style={styles.statusBar}>
            <Text style={styles.timeText}>9:41</Text>
            <View style={styles.statusIcons}>
              <View style={styles.statusDot} />
              <View style={styles.statusDot} />
              <View style={styles.statusDot} />
            </View>
          </View>

          <ScrollView
            style={styles.content}
            contentContainerStyle={{ paddingBottom: 24 }}
            showsVerticalScrollIndicator={false}
          >
            <Image source={logo} style={styles.logo} resizeMode="contain" />

            <Text style={styles.welcome}>Welcome back to your stories</Text>

            <Text style={styles.title}>Sign In</Text>
            <Text style={styles.subtitle}>Continue your journey</Text>

            {/* Email */}
            <View style={styles.fieldWrapper}>
              <Text style={styles.label}>Email</Text>
              <View style={styles.inputContainer}>
                <Text style={styles.leadingIcon}>✉️</Text>
                <TextInput
                  placeholder="Enter your email"
                  placeholderTextColor="#9CA3AF"
                  autoCapitalize="none"
                  keyboardType="email-address"
                  style={styles.input}
                  onChangeText={setEmail}
                  value={email}
                />
              </View>
            </View>

            {/* Password */}
            <View style={styles.fieldWrapper}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.inputContainer}>
                <Text style={styles.leadingIcon}>🔒</Text>
                <TextInput
                  placeholder="Enter your password"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry
                  style={styles.input}
                  onChangeText={setPassword}
                  value={password}
                />
                <Text style={styles.trailingIcon}>👁️</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.forgotWrapper}>
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>

            {/* Button Sign In */}
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleLogin}
              disabled={loading}
            >
              <Text style={styles.primaryButtonText}>
                {loading ? "Signing In..." : "Sign In"}
              </Text>
            </TouchableOpacity>

            {/* Go to Sign Up */}
            <View style={styles.bottomTextRow}>
              <Text style={styles.bottomText}>Don&apos;t have an account? </Text>
              <TouchableOpacity onPress={() => router.push("/register")}>
                <Text style={styles.bottomTextLink}>Sign Up</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>

          {/* Bottom nav dummy */}
          <View style={styles.tabBar}>
            <View style={styles.tabItemActive}>
              <Text style={styles.tabIcon}>🏠</Text>
              <Text style={styles.tabLabelActive}>Home</Text>
            </View>
            <View style={styles.tabItem}>
              <Text style={styles.tabIcon}>📖</Text>
              <Text style={styles.tabLabel}>Read</Text>
            </View>
            <View style={styles.tabItem}>
              <Text style={styles.tabIcon}>📚</Text>
              <Text style={styles.tabLabel}>Library</Text>
            </View>
            <View style={styles.tabItem}>
              <Text style={styles.tabIcon}>👤</Text>
              <Text style={styles.tabLabel}>Profile</Text>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#007bff",
  },
  outer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 24,
  },
  phoneFrame: {
    width: width * 0.8,
    backgroundColor: "#ffffff",
    borderRadius: 30,
    overflow: "hidden",
    elevation: 8,
  },
  statusBar: {
    height: 36,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#00a0ff",
  },
  timeText: {
    color: "#ffffff",
    fontWeight: "600",
  },
  statusIcons: {
    flexDirection: "row",
    gap: 6,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#ffffff",
  },
  content: {
    backgroundColor: "#f9fbff",
    paddingHorizontal: 20,
  },
  logo: {
    width: 60,
    height: 60,
    alignSelf: "center",
    marginTop: 24,
    marginBottom: 16,
  },
  welcome: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 4,
    color: "#111827",
  },
  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 20,
  },
  fieldWrapper: {
    marginBottom: 14,
  },
  label: {
    fontSize: 14,
    color: "#374151",
    marginBottom: 6,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#ffffff",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  leadingIcon: {
    marginRight: 8,
  },
  trailingIcon: {
    marginLeft: 8,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: "#111827",
  },
  forgotWrapper: {
    alignSelf: "flex-end",
    marginTop: 4,
    marginBottom: 20,
  },
  forgotText: {
    fontSize: 13,
    color: "#2563EB",
    fontWeight: "600",
  },
  primaryButton: {
    backgroundColor: "#2563EB",
    borderRadius: 999,
    paddingVertical: 12,
    alignItems: "center",
    marginBottom: 20,
  },
  primaryButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
  bottomTextRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 16,
  },
  bottomText: {
    fontSize: 14,
    color: "#6B7280",
  },
  bottomTextLink: {
    fontSize: 14,
    color: "#2563EB",
    fontWeight: "600",
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: "#E5E7EB",
    justifyContent: "space-around",
  },
  tabItem: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  tabItemActive: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  tabIcon: {
    fontSize: 20,
    marginBottom: 2,
  },
  tabLabel: {
    fontSize: 11,
    color: "#9CA3AF",
  },
  tabLabelActive: {
    fontSize: 11,
    color: "#2563EB",
    fontWeight: "600",
  },
});
