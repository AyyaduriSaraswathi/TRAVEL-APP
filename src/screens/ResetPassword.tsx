import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function ResetPassword({ navigation }: any) {
  const [email, setEmail] = useState("");

  const handleSendEmail = () => {
    if (!email) return;

    // 🔐 REAL WORLD:
    // API → send reset email / OTP
    navigation.navigate("CheckEmail", { email });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reset Password</Text>
      <Text style={styles.subtitle}>
        Enter the email address associated{'\n'} with your account
      </Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
      />

      <TouchableOpacity
        style={[styles.button, !email && styles.disabled]}
        disabled={!email}
        onPress={handleSendEmail}
      >
        <Text style={styles.buttonText}>Send Email</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, 
    justifyContent: "center",
     padding: 20,
     marginBottom:300,
     },
  title: { fontSize: 26, fontWeight: "bold", textAlign: "center" },
  subtitle: { textAlign: "center", color: "#777", marginVertical: 15 },
  input: {
    height: 50,
    backgroundColor: "#eee",
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  button: {
    height: 50,
    backgroundColor: "#0B5ED7",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  disabled: { backgroundColor: "#9BBBEF" },
  buttonText: { color: "#fff", fontSize: 18 },
});