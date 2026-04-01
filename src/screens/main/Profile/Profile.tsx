import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

export default function Profile() {
  const user = {
    name: "Alex Thompson",
    avatar: "https://i.pravatar.cc/150?img=33",
    email: "alex.thompson@email.com",
    phone: "+1 (555) 123-4567",
    memberSince: "January 2024",
    rating: 4.9,
    totalTrips: 47,
    verifications: {
      email: true,
      phone: true,
      id: true,
    },
  };

  const stats = [
    { label: "Trips as passenger", value: "32" },
    { label: "Trips as driver", value: "15" },
    { label: "Rating", value: "4.9", icon: "star" },
  ];

  const menuItems = [
    { icon: "car-outline", label: "My Vehicles" },
    { icon: "shield-checkmark-outline", label: "Verification" },
    { icon: "settings-outline", label: "Settings" },
    { icon: "help-circle-outline", label: "Help & Support" },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={["#2563eb", "#3b82f6"]}
        style={styles.header}
      >
        <View style={styles.headerRow}>
          <Image source={{ uri: user.avatar }} style={styles.avatar} />

          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{user.name}</Text>
            <Text style={styles.member}>
              Member since {user.memberSince}
            </Text>
          </View>
        </View>

        {/* Verification badges */}
        <View style={styles.badges}>
          {user.verifications.email && (
            <View style={styles.badge}>
              <Ionicons name="mail" size={12} color="white" />
              <Text style={styles.badgeText}>Email verified</Text>
            </View>
          )}

          {user.verifications.phone && (
            <View style={styles.badge}>
              <Ionicons name="call" size={12} color="white" />
              <Text style={styles.badgeText}>Phone verified</Text>
            </View>
          )}
        </View>
      </LinearGradient>

      {/* Stats */}
      <View style={styles.statsCard}>
        <View style={styles.statsRow}>
          {stats.map((stat, i) => (
            <View key={i} style={styles.statItem}>
              <View style={styles.statValue}>
                <Text style={styles.statNumber}>
                  {stat.value}
                </Text>

                {stat.icon && (
                  <Ionicons
                    name="star"
                    size={16}
                    color="#facc15"
                  />
                )}
              </View>

              <Text style={styles.statLabel}>
                {stat.label}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Contact Info */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Contact Information
        </Text>

        <View style={styles.contactRow}>
          <Ionicons
            name="mail-outline"
            size={20}
            color="#9ca3af"
          />
          <Text style={styles.contactText}>
            {user.email}
          </Text>
        </View>

        <View style={styles.contactRow}>
          <Ionicons
            name="call-outline"
            size={20}
            color="#9ca3af"
          />
          <Text style={styles.contactText}>
            {user.phone}
          </Text>
        </View>
      </View>

      {/* Menu */}
      <View style={styles.card}>
        {menuItems.map((item, i) => (
          <TouchableOpacity
            key={i}
            style={styles.menuItem}
          >
            <Ionicons
              name={item.icon}
              size={22}
              color="#4b5563"
            />

            <Text style={styles.menuLabel}>
              {item.label}
            </Text>

            <Ionicons
              name="chevron-forward"
              size={20}
              color="#9ca3af"
            />
          </TouchableOpacity>
        ))}
      </View>

      {/* Logout */}
      <TouchableOpacity style={styles.logout}>
        <Ionicons
          name="log-out-outline"
          size={20}
          color="#dc2626"
        />

        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f4f6",
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 30,
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },

  name: {
    fontSize: 22,
    fontWeight: "600",
    color: "white",
  },

  member: {
    color: "#dbeafe",
    marginTop: 4,
  },

  badges: {
    flexDirection: "row",
    marginTop: 15,
    gap: 8,
  },

  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },

  badgeText: {
    fontSize: 11,
    color: "white",
  },

  statsCard: {
    backgroundColor: "white",
    marginHorizontal: 20,
    marginTop: -20,
    padding: 20,
    borderRadius: 20,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  statItem: {
    alignItems: "center",
    flex: 1,
  },

  statValue: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  statNumber: {
    fontSize: 22,
    fontWeight: "600",
  },

  statLabel: {
    fontSize: 12,
    color: "#6b7280",
    marginTop: 4,
    textAlign: "center",
  },

  card: {
    backgroundColor: "white",
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 16,
    padding: 16,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  },

  contactRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginVertical: 6,
  },

  contactText: {
    fontSize: 14,
    color: "#374151",
  },

  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },

  menuLabel: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
  },

  logout: {
    marginHorizontal: 20,
    marginVertical: 25,
    borderWidth: 1,
    borderColor: "#fecaca",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
  },

  logoutText: {
    color: "#dc2626",
    fontWeight: "600",
  },
});