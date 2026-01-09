import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  const logout = async () => {
    await AsyncStorage.removeItem("meetme_session");
    Alert.alert("Listo", "Sesión cerrada ✅");
    router.replace("/auth/login");
  };
console.log("PANTALLA ACTUAL","AQUI");
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meet Me</Text>

      <View style={styles.card}>
        <Text style={styles.h2}>Home</Text>
        <Text style={styles.p}>Acá van tus funciones: explorar, radar, perfiles, etc.</Text>

        <TouchableOpacity style={styles.btn} onPress={() => Alert.alert("OK", "Función en construcción")}>
          <Text style={styles.btnText}>Explorar perfiles cercanos</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.btn, styles.btnDanger]} onPress={logout}>
          <Text style={styles.btnText}>Cerrar sesión</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#12A7E3", alignItems: "center", justifyContent: "center", padding: 20 },
  title: { fontSize: 34, color: "white", fontWeight: "800", marginBottom: 20 },
  card: { width: "100%", maxWidth: 420, backgroundColor: "white", borderRadius: 18, padding: 18 },
  h2: { fontSize: 20, fontWeight: "800", marginBottom: 8 },
  p: { color: "#374151", marginBottom: 14 },
  btn: { marginTop: 10, backgroundColor: "#0EA5E9", padding: 14, borderRadius: 14, alignItems: "center" },
  btnDanger: { backgroundColor: "#ef4444" },
  btnText: { color: "white", fontWeight: "800", fontSize: 16 },
});
