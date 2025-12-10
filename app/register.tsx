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
const logo = require("../assets/images/logo.png"); // sesuaikan path

export default function Register() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    if (!email || !password) {
      alert("Email dan password wajib diisi.");
      return;
    }

    if (password !== confirm) {
      alert("Password dan konfirmasi tidak sama.");
      return;
    }

    try {
      setLoading(true);
      const { error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) {
        alert(error.message);
      } else {
        alert("Check your email for confirmation!");
        router.replace("/login");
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

            <Text style={styles.heading}>Join millions of readers & viewers</Text>

            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>Start your entertainment journey</Text>

            {/* Full Name */}
            <View style={styles.fieldWrapper}>
              <Text style={styles.label}>Full Name</Text>
              <View style={styles.inputContainer}>
                <Text style={styles.leadingIcon}>👤</Text>
                <TextInput
                  placeholder="Enter your full name"
                  placeholderTextColor="#9CA3AF"
                  style={styles.input}
                  value={fullName}
                  onChangeText={setFullName}
                />
              </View>
            </View>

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
                  value={email}
                  onChangeText={setEmail}
                />
              </View>
            </View>

            {/* Password */}
            <View style={styles.fieldWrapper}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.inputContainer}>
                <Text style={styles.leadingIcon}>🔒</Text>
                <TextInput
                  placeholder="Create a password"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry
                  style={styles.input}
                  value={password}
                  onChangeText={setPassword}
                />
                <Text style={styles.trailingIcon}>👁️</Text>
              </View>
            </View>

            {/* Confirm Password */}
            <View style={styles.fieldWrapper}>
              <Text style={styles.label}>Confirm Password</Text>
              <View style={styles.inputContainer}>
                <Text style={styles.leadingIcon}>🔒</Text>
                <TextInput
                  placeholder="Confirm your password"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry
                  style={styles.input}
                  value={confirm}
                  onChangeText={setConfirm}
                />
                <Text style={styles.trailingIcon}>👁️</Text>
              </View>
            </View>

            {/* Terms */}
            <View style={styles.termsRow}>
              <View style={styles.checkbox} />
              <Text style={styles.termsText}>
                I agree to the{" "}
                <Text style={styles.linkText}>Terms of Service</Text> and{" "}
                <Text style={styles.linkText}>Privacy Policy</Text>
              </Text>
            </View>

            {/* Button Register */}
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleRegister}
              disabled={loading}
            >
              <Text style={styles.primaryButtonText}>
                {loading ? "Creating..." : "Create Account"}
              </Text>
            </TouchableOpacity>

            {/* Already have account */}
            <View style={styles.bottomTextRow}>
              <Text style={styles.bottomText}>Already have an account? </Text>
              <TouchableOpacity onPress={() => router.replace("/login")}>
                <Text style={styles.bottomTextLink}>Sign In</Text>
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
  heading: {
    textAlign: "center",
    fontSize: 14,
    color: "#6B7280",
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
  termsRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 18,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#6B7280",
    marginRight: 8,
    marginTop: 2,
  },
  termsText: {
    flex: 1,
    fontSize: 13,
    color: "#6B7280",
  },
  linkText: {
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
