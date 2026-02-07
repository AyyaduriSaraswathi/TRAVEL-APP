import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";

type Props = NativeStackScreenProps<RootStackParamList, "ViewProfile">;

export default function ViewProfile({ route, navigation }: Props) {
  const { profile } = route.params;

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>

        <Text style={styles.title}>View Profile</Text>

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.edit}>Edit</Text>
        </TouchableOpacity>
      </View>

      {/* Profile Image */}
      <Image
        source={
          profile.image
            ? { uri: profile.image }
            : { uri: "https://image2url.com/r2/default/images/1767423898434-8530b4c7-a070-4f93-866c-a2cc03a3aa8e.jpg" }
        }
        style={styles.avatar}
      />

      {/* Profile Details */}
      <Text style={styles.text}>{profile.name}</Text>
      <Text style={styles.text}>{profile.email}</Text>
      <Text style={styles.text}>{profile.phone}</Text>
      <Text style={styles.text}>{profile.gender}</Text>
      <Text style={styles.text}>{profile.date}</Text>

    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 30,
    marginBottom: 30
  },

  back: {
    fontSize: 22
  },

  title: {
    fontSize: 20,
    fontWeight: "bold"
  },

  edit: {
    color: "#0b5ed7",
    fontWeight: "bold",
    fontSize: 16
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignSelf: "center",
    marginBottom: 30
  },

  text: {
    borderBottomWidth: 1,
    borderColor: "#ccc",
    paddingVertical: 12,
    fontSize: 16
  }
});