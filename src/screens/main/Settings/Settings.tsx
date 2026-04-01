import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import {
  MapPin,
  Calendar,
  Clock,
  Users,
  DollarSign,
  Car,
} from "lucide-react-native";
import { Picker } from "@react-native-picker/picker";

export default function PublishRideScreen() {
  const [formData, setFormData] = useState({
    from: "",
    to: "",
    date: "",
    time: "",
    seats: "1",
    price: "",
    carModel: "",
    description: "",
  });

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    Alert.alert("Success", "Ride published successfully!");
    setFormData({
      from: "",
      to: "",
      date: "",
      time: "",
      seats: "1",
      price: "",
      carModel: "",
      description: "",
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Publish a Ride</Text>
        <Text style={styles.subtitle}>
          Share your journey and earn money
        </Text>
      </View>

      {/* Route Details */}
      <Section title="Route Details">
        <IconInput
          icon={<MapPin size={20} color="#2563EB" />}
          placeholder="Departure location"
          value={formData.from}
          onChangeText={(v) => updateField("from", v)}
        />

        <IconInput
          icon={<MapPin size={20} color="#16A34A" />}
          placeholder="Arrival location"
          value={formData.to}
          onChangeText={(v) => updateField("to", v)}
        />
      </Section>

      {/* Date & Time */}
      <Section title="Date & Time">
        <View style={styles.row}>
          <IconInput
            icon={<Calendar size={20} color="#9CA3AF" />}
            placeholder="YYYY-MM-DD"
            value={formData.date}
            onChangeText={(v) => updateField("date", v)}
            half
          />

          <IconInput
            icon={<Clock size={20} color="#9CA3AF" />}
            placeholder="HH:MM"
            value={formData.time}
            onChangeText={(v) => updateField("time", v)}
            half
          />
        </View>
      </Section>

      {/* Ride Details */}
      <Section title="Ride Details">
        <View style={styles.row}>
          <View style={styles.half}>
            <Users size={20} color="#9CA3AF" style={styles.icon} />
            <Picker
              selectedValue={formData.seats}
              onValueChange={(v) => updateField("seats", v)}
              style={styles.picker}
            >
              <Picker.Item label="1 seat" value="1" />
              <Picker.Item label="2 seats" value="2" />
              <Picker.Item label="3 seats" value="3" />
              <Picker.Item label="4 seats" value="4" />
            </Picker>
          </View>

          <IconInput
            icon={<DollarSign size={20} color="#9CA3AF" />}
            placeholder="Price per seat"
            value={formData.price}
            keyboardType="numeric"
            onChangeText={(v) => updateField("price", v)}
            half
          />
        </View>

        <IconInput
          icon={<Car size={20} color="#9CA3AF" />}
          placeholder="Car model (e.g., Toyota Camry)"
          value={formData.carModel}
          onChangeText={(v) => updateField("carModel", v)}
        />
      </Section>

      {/* Additional Info */}
      <Section title="Additional Information">
        <TextInput
          multiline
          numberOfLines={4}
          placeholder="Add details passengers should know..."
          value={formData.description}
          onChangeText={(v) => updateField("description", v)}
          style={styles.textarea}
        />
      </Section>

      {/* Submit */}
      <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
        <Text style={styles.submitText}>Publish Ride</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

/* ---------- Reusable Components ---------- */

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

function IconInput({
  icon,
  half,
  ...props
}: any) {
  return (
    <View style={[styles.inputWrapper, half && styles.half]}>
      {icon}
      <TextInput {...props} style={styles.input} />
    </View>
  );
}