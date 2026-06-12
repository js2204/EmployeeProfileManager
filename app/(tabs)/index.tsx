import { router } from "expo-router";
import { signOut } from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
} from "firebase/firestore";
import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  Linking,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { auth, db } from "../../services/firebase";


export default function Dashboard() {
  const [employees, setEmployees] = useState<any[]>([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "employees"),
      (snapshot) => {
        const employeeList = snapshot.docs.map((document) => ({
          id: document.id,
          ...document.data(),
        }));

        setEmployees(employeeList);
      }
    );

    return () => unsubscribe();
  }, []);

const handleLogout = () => {
  Alert.alert(
    "Logout",
    "Are you sure you want to logout?",
    [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          try {
            await signOut(auth);
            router.replace("/(auth)/login");
          } catch (error) {
            console.log(error);
            Alert.alert("Error", "Failed to logout.");
          }
        },
      },
    ]
  );
};
  const [search, setSearch] = useState("");
const filteredEmployees = employees.filter((employee) =>
  (employee.name || "")
    .toLowerCase()
    .includes(search.toLowerCase())
);

  const handleDelete = async (id: string) => {
    Alert.alert(
      "Delete Employee",
      "Are you sure you want to delete this employee?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteDoc(doc(db, "employees", id));

              Alert.alert(
                "Success",
                "Employee deleted successfully."
              );
            } catch (error) {
              console.log(error);

              Alert.alert(
                "Error",
                "Failed to delete employee."
              );
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
  <View>
    <Text style={styles.greeting}>Welcome 👋</Text>
    <Text style={styles.title}>Employee Dashboard</Text>
  </View>
    <TouchableOpacity
    onPress={() =>
      Alert.alert(
        "Menu",
        "Select an option",
        [
          {
            text: "Logout",
            onPress: handleLogout,
          },
          {
            text: "Cancel",
            style: "cancel",
          },
        ]
      )
    }
  >
    <Text style={styles.menuIcon}>☰</Text>
  </TouchableOpacity>
</View>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push("/add-employee")}
      >
        <Text style={styles.buttonText}>+ Add Employee</Text>
      </TouchableOpacity>
      <TextInput
  placeholder="🔍 Search employee by name..."
  value={search}
  onChangeText={setSearch}
  style={styles.searchInput}
/>
<View style={styles.statsCard}>
  <Text style={styles.statsTitle}>Total Employees</Text>
  <Text style={styles.statsValue}>
    {filteredEmployees.length}
  </Text>
</View>

<FlatList
  data={filteredEmployees}
  keyExtractor={(item) => item.id}
  showsVerticalScrollIndicator={false}
  ListEmptyComponent={
    <View
      style={{
        alignItems: "center",
        marginTop: 80,
      }}
    >
      <Text style={{ fontSize: 60 }}>👤</Text>

      <Text
        style={{
          fontSize: 22,
          fontWeight: "bold",
          marginTop: 10,
        }}
      >
        No Employees Found
      </Text>

      <Text
        style={{
          color: "#6B7280",
          marginTop: 8,
        }}
      >
        Tap "+ Add Employee" to create your first employee.
      </Text>
    </View>
  }
  renderItem={({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Image
          source={{
            uri:
              item.image ||
              "https://via.placeholder.com/100",
          }}
          style={styles.avatar}
        />

        <View style={styles.infoContainer}>
          <Text style={styles.employeeName}>
            {item.name}
          </Text>

          <Text style={styles.employeeRole}>
            💼 {item.designation}
          </Text>

        <Text
  style={[
    styles.employeeDetail,
    { color: "#2563EB", textDecorationLine: "underline" },
  ]}
  onPress={() => Linking.openURL(`mailto:${item.email}`)}
>
  📧 {item.email}
</Text>

          <Text
  style={[
    styles.employeeDetail,
    { color: "#2563EB", textDecorationLine: "underline" },
  ]}
  onPress={() => Linking.openURL(`tel:${item.phone}`)}
>
  📞 {item.phone}
</Text>
        </View>
      </View>

      <View style={styles.actionRow}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() =>
            router.push({
              pathname: "/edit-employee",
              params: { id: item.id },
            })
          }
        >
          <Text style={styles.buttonText}>
            ✏️ Edit
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDelete(item.id)}
        >
          <Text style={styles.buttonText}>
            🗑️ Delete
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  )}
/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    padding: 16,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#1E3A8A",
    marginBottom: 20,
  },

  addButton: {
    backgroundColor: "#2563EB",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },

  image: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignSelf: "center",
    marginBottom: 12,
  },

  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 6,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  searchInput: {
  backgroundColor: "#FFFFFF",
  padding: 12,
  borderRadius: 10,
  borderWidth: 1,
  borderColor: "#D1D5DB",
  marginBottom: 16,
  fontSize: 16,
},
header: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 20,
},

greeting: {
  fontSize: 16,
  color: "#6B7280",
},

logoutButton: {
  backgroundColor: "#111827",
  paddingHorizontal: 14,
  paddingVertical: 10,
  borderRadius: 10,
},

logoutText: {
  color: "#FFFFFF",
  fontWeight: "600",
},
statsCard: {
  backgroundColor: "#2563EB",
  paddingVertical: 12,
  paddingHorizontal: 20,
  borderRadius: 14,
  marginBottom: 20,
},

statsTitle: {
  color: "#FFFFFF",
  fontSize: 14,
},

statsValue: {
  color: "#FFFFFF",
  fontSize: 28,
  fontWeight: "bold",
  marginTop: 2,
},
card: {
  backgroundColor: "#FFFFFF",
  borderRadius: 18,
  padding: 18,
  marginBottom: 18,
  elevation: 4,
},

cardHeader: {
  flexDirection: "row",
  alignItems: "center",
},

avatar: {
  width: 80,
  height: 80,
  borderRadius: 40,
  marginRight: 15,
},

infoContainer: {
  flex: 1,
},

employeeName: {
  fontSize: 22,
  fontWeight: "700",
  color: "#111827",
},

employeeRole: {
  fontSize: 16,
  color: "#2563EB",
  marginTop: 2,
  marginBottom: 8,
},

employeeDetail: {
  fontSize: 15,
  color: "#6B7280",
  marginBottom: 3,
},

actionRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  marginTop: 18,
},

editButton: {
  flex: 1,
  backgroundColor: "#2563EB",
  paddingVertical: 12,
  borderRadius: 10,
  alignItems: "center",
  marginRight: 8,
},

deleteButton: {
  flex: 1,
  backgroundColor: "#6B7280",
  paddingVertical: 12,
  borderRadius: 10,
  alignItems: "center",
  marginLeft: 8,
},
menuIcon: {
  fontSize: 28,
  color: "#111827",
  fontWeight: "bold",
},
});
