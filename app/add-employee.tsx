import * as ImagePicker from "expo-image-picker";
import { addDoc, collection } from "firebase/firestore";
import React, { useState } from "react";
import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity
} from "react-native";
import { db } from "../services/firebase";

export default function AddEmployee() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [designation, setDesignation] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        "Permission Required",
        "Please allow gallery access to select an image."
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
const uploadImage = async () => {
  if (!image) {
    Alert.alert("Error", "Please select an image first.");
    return null;
  }

  const data = new FormData();

  data.append("file", {
    uri: image,
    type: "image/jpeg",
    name: "employee.jpg",
  } as any);

  data.append("upload_preset", "employee_upload");

  try {
    const response = await fetch(
      "https://api.cloudinary.com/v1_1/daanhrjjp/image/upload",
      {
        method: "POST",
        body: data,
      }
    );

    const result = await response.json();

    console.log(result);

    return result.secure_url;
  } catch (error) {
    console.error(error);
    Alert.alert("Upload Failed", "Could not upload image.");
    return null;
  }
};
const handleSave = async () => {
    
  if (!name || !email || !phone || !designation || !image) {
    Alert.alert(
      "Missing Details",
      "Please fill all fields and select an image."
    );
    return;
  }
  // Validate email
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailRegex.test(email)) {
  Alert.alert(
    "Invalid Email",
    "Please enter a valid email address."
  );
  return;
}

// Validate phone number (10 digits)
const phoneRegex = /^\d{10}$/;

if (!phoneRegex.test(phone)) {
  Alert.alert(
    "Invalid Phone Number",
    "Phone number must contain exactly 10 digits."
  );
  return;
}

  setLoading(true);

  try {
    const imageUrl = await uploadImage();

    if (!imageUrl) {
      Alert.alert("Error", "Image upload failed.");
      return;
    }

    await addDoc(collection(db, "employees"), {
      name,
      email,
      phone,
      designation,
      image: imageUrl,
      createdAt: new Date(),
    });

    Alert.alert("Success", "Employee saved successfully!");

    setName("");
    setEmail("");
    setPhone("");
    setDesignation("");
    setImage(null);
  } catch (error) {
    console.log(error);
    Alert.alert("Error", "Failed to save employee.");
  } finally {
    setLoading(false);
  }
};
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Add Employee</Text>

<TextInput
  style={styles.input}
  placeholder="Full Name"
  placeholderTextColor="#9CA3AF"
  value={name}
  onChangeText={setName}
/>

<TextInput
  style={styles.input}
  placeholder="Email"
  placeholderTextColor="#9CA3AF"
  value={email}
  onChangeText={setEmail}
/>

<TextInput
  style={styles.input}
  placeholder="Phone Number"
  placeholderTextColor="#9CA3AF"
  value={phone}
  onChangeText={setPhone}
/>

<TextInput
  style={styles.input}
  placeholder="Designation"
  placeholderTextColor="#9CA3AF"
  value={designation}
  onChangeText={setDesignation}
/>
      <TouchableOpacity style={styles.imageButton} onPress={pickImage}>
        <Text style={styles.imageButtonText}>
          📷 Select Profile Picture
        </Text>
      </TouchableOpacity>

      {image && (
        <Image
          source={{ uri: image }}
          style={styles.profileImage}
        />
      )}

      <TouchableOpacity
  style={[
    styles.saveButton,
    loading && { opacity: 0.7 },
  ]}
  onPress={handleSave}
  disabled={loading}
>
  <Text style={styles.saveButtonText}>
    {loading ? "Saving..." : "Save Employee"}
  </Text>
</TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#F5F7FA",
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 25,
    color: "#1E3A8A",
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
  },
  imageButton: {
    backgroundColor: "#E5E7EB",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },
  imageButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  profileImage: {
    width: 140,
    height: 140,
    borderRadius: 70,
    alignSelf: "center",
    marginBottom: 20,
  },
  saveButton: {
    backgroundColor: "#2563EB",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});