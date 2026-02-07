import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function CheckEmail({ route, navigation }: any) {
  const { email } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Check your email</Text>

      <View style={styles.circle}>
        <Text style={styles.check}>✓</Text>
      </View>

      <Text style={styles.subtitle}>
        Enter the email address associated{"\n"}with your account{"\n"}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          navigation.navigate("CreateNewPassword", { email })
        }
      >
        <Text style={styles.buttonText}>Go Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  circle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#0a59cf",
    justifyContent: "center",
    alignItems: "center",
  },
  check: { 
    color: "#fff", 
    fontSize: 60, 
    fontWeight:
     "bold"
     },
  subtitle: { textAlign: "center", color: "#777", marginVertical: 30 },
  button: {
    height: 50,
    width: "100%",
    backgroundColor: "#104ca8",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginTop:50
  },
  buttonText: { 
    color: "#fff",
     fontSize: 18
     },
});
