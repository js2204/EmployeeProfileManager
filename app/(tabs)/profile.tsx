import { useLocalSearchParams } from "expo-router";
import { doc, getDoc } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { db } from "../../services/firebase";

export default function Profile() {
  const { id } = useLocalSearchParams();
  const [employee, setEmployee] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const ref = doc(db, "employees", String(id));
        const snap = await getDoc(ref);

        if (snap.exists()) {
          setEmployee(snap.data());
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchEmployee();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!employee) {
    return (
      <View style={styles.loader}>
        <Text>Employee not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={{ uri: employee.image }}
        style={styles.image}
      />

      <Text style={styles.name}>{employee.name}</Text>

      <Text style={styles.label}>Email</Text>
      <Text style={styles.value}>{employee.email}</Text>

      <Text style={styles.label}>Phone</Text>
      <Text style={styles.value}>{employee.phone}</Text>

      <Text style={styles.label}>Designation</Text>
      <Text style={styles.value}>{employee.designation}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    alignItems: "center",
    backgroundColor: "#F5F7FA",
    flexGrow: 1,
  },
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: 160,
    height: 160,
    borderRadius: 80,
    marginBottom: 20,
  },
  name: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#1E3A8A",
  },
  label: {
    alignSelf: "flex-start",
    fontSize: 14,
    fontWeight: "600",
    color: "#6B7280",
    marginTop: 12,
  },
  value: {
    alignSelf: "flex-start",
    fontSize: 18,
    color: "#111827",
  },
});