import React from "react";
import {
  Dimensions,
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

// ganti path logo sesuai asetmu
const logo = require("../assets/images/logo.png");

export default function Home() {
  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="light-content" />
      <View style={styles.outer}>
        {/* “Frame” HP */}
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

            <Text style={styles.subtitle}>Your gateway to endless stories</Text>

            {/* Search */}
            <View style={styles.searchBox}>
              <Text style={styles.searchIcon}>🔍</Text>
              <TextInput
                placeholder="Search stories..."
                placeholderTextColor="#A0A0A0"
                style={styles.searchInput}
              />
            </View>

            {/* Featured Today */}
            <Text style={styles.sectionTitle}>Featured Today</Text>
            <View style={styles.featuredCard}>
              <Image
                source={{
                  uri: "https://images.pexels.com/photos/590493/pexels-photo-590493.jpeg",
                }}
                style={styles.featuredImage}
              />
              <View style={styles.featuredOverlay} />
              <View style={styles.featuredContent}>
                <View style={styles.categoryPill}>
                  <Text style={styles.categoryText}>Fantasy</Text>
                </View>
                <Text style={styles.featuredTitle}>
                  Whispers of the Forgotten Realm
                </Text>
                <Text style={styles.featuredAuthor}>by Elena Rivers</Text>
              </View>
            </View>

            {/* Trending */}
            <View style={styles.trendingHeader}>
              <Text style={styles.sectionTitle}>Trending Stories</Text>
              <Text style={styles.seeAll}>See All</Text>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 4 }}
            >
              {TRENDING_IMAGES.map((uri, index) => (
                <View key={index} style={styles.trendingItem}>
                  <Image source={{ uri }} style={styles.trendingImage} />
                </View>
              ))}
            </ScrollView>
          </ScrollView>

          {/* Bottom nav */}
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

const TRENDING_IMAGES = [
  "https://images.pexels.com/photos/46274/pexels-photo-46274.jpeg",
  "https://images.pexels.com/photos/415071/pexels-photo-415071.jpeg",
  "https://images.pexels.com/photos/46274/pexels-photo-46274.jpeg",
];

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
    paddingHorizontal: 16,
  },
  logo: {
    width: 60,
    height: 60,
    alignSelf: "center",
    marginTop: 24,
    marginBottom: 8,
  },
  subtitle: {
    textAlign: "left",
    fontSize: 16,
    color: "#555",
    marginBottom: 20,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
    color: "#111827",
  },
  featuredCard: {
    borderRadius: 18,
    overflow: "hidden",
    marginBottom: 24,
  },
  featuredImage: {
    width: "100%",
    height: 170,
  },
  featuredOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  featuredContent: {
    position: "absolute",
    bottom: 16,
    left: 16,
    right: 16,
  },
  categoryPill: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: "#2563EB",
    marginBottom: 8,
  },
  categoryText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "600",
  },
  featuredTitle: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
  },
  featuredAuthor: {
    color: "#e5e7eb",
    fontSize: 12,
  },
  trendingHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  seeAll: {
    fontSize: 13,
    color: "#2563EB",
    fontWeight: "600",
  },
  trendingItem: {
    width: 110,
    height: 150,
    borderRadius: 14,
    overflow: "hidden",
    marginRight: 12,
    backgroundColor: "#e5e7eb",
  },
  trendingImage: {
    width: "100%",
    height: "100%",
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
