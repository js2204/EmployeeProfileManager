import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams, useRouter } from "expo-router";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import {
    Alert,
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { db } from "../services/firebase";


export default function EditEmployee() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [designation, setDesignation] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    loadEmployee();
  }, []);

  const loadEmployee = async () => {
    try {
      const ref = doc(db, "employees", id as string);
      const snap = await getDoc(ref);

      if (snap.exists()) {
        const data = snap.data();

        setName(data.name || "");
        setEmail(data.email || "");
        setPhone(data.phone || "");
        setDesignation(data.designation || "");
        setImage(data.image || "");
      }
    } catch (error) {
      console.log(error);
    }
  };
const updateEmployee = async () => {
  // Validate email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    Alert.alert(
      "Invalid Email",
      "Please enter a valid email address."
    );
    return;
  }

  // Validate phone
  const phoneRegex = /^\d{10}$/;

  if (!phoneRegex.test(phone)) {
    Alert.alert(
      "Invalid Phone Number",
      "Phone number must contain exactly 10 digits."
    );
    return;
  }

  try {
    await updateDoc(doc(db, "employees", id as string), {
      name,
      email,
      phone,
      designation,
      image,
    });

    Alert.alert("Success", "Employee updated successfully!");
    router.back();
  } catch (error) {
    console.log("Update Error:", error);
    Alert.alert("Error", "Failed to update employee.");
  }
};
  const pickImage = async () => {
  const permission =
    await ImagePicker.requestMediaLibraryPermissionsAsync();

  if (!permission.granted) {
    Alert.alert(
      "Permission Required",
      "Please allow gallery access."
    );
    return;
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    allowsEditing: true,
    quality: 1,
  });

  if (!result.canceled) {
    setImage(result.assets[0].uri);
  }
};


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Edit Employee</Text>

      <Image
  source={{
    uri:
      image ||
      "https://via.placeholder.com/150",
  }}
  style={{
    width: 140,
    height: 140,
    borderRadius: 70,
    alignSelf: "center",
    marginBottom: 20,
  }}
/>

<TouchableOpacity
  onPress={pickImage}
  style={{
    backgroundColor: "#2563EB",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  }}
>
  <Text
    style={{
      color: "#FFFFFF",
      fontWeight: "bold",
    }}
  >
    Change Profile Picture
  </Text>
</TouchableOpacity>

      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Full Name"
      />

      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholder="Email"
      />

      <TextInput
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
        placeholder="Phone"
      />

      <TextInput
        style={styles.input}
        value={designation}
        onChangeText={setDesignation}
        placeholder="Designation"
      />

      <TouchableOpacity
        style={styles.button}
        onPress={updateEmployee}
      >
        <Text style={styles.buttonText}>
          Save Changes
        </Text>
      </TouchableOpacity>

    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F5F7FA",
    justifyContent: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#1E3A8A",
  },

  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
  logoutButton: {
  backgroundColor: "#111827",
  padding: 14,
  borderRadius: 10,
  alignItems: "center",
  marginBottom: 20,
},
});