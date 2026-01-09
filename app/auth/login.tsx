import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const FIREBASE_API_KEY = "AIzaSyCoLbU6f_t8xAuc9_gcvW7hty3ctCSzbpc";

const SIGN_IN_URL = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${FIREBASE_API_KEY}`;

type AuthSession = {
  idToken: string;
  email: string;
  refreshToken: string;
  localId: string;
};

export default function LoginScreen() {
  Alert.alert("DEBUG", "Se montó LOGIN.tsx");

  console.log("✅ CARGÓ /auth/login.tsx", Platform.OS);

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = email.trim();
    if (!e.includes("@")) {
      Alert.alert("Error", "Ingresá un correo válido.");
      return false;
    }
    if (password.length < 6) {
      Alert.alert("Error", "La contraseña debe tener al menos 6 caracteres.");
      return false;
    }
    return true;
  };

  const firebaseErrorToSpanish = (code?: string) => {
    switch (code) {
      case "INVALID_PASSWORD":
        return "Contraseña incorrecta.";
      case "EMAIL_NOT_FOUND":
        return "No existe una cuenta con ese correo.";
      case "USER_DISABLED":
        return "El usuario fue deshabilitado.";
      case "TOO_MANY_ATTEMPTS_TRY_LATER":
        return "Demasiados intentos. Probá más tarde.";
      default:
        return "Ocurrió un error. Revisá los datos e intentá de nuevo.";
    }
  };

  const handleLogin = async () => {
    console.log("🟦 CLICK Entrar"); // <- si esto no aparece, el botón no está conectando
    Alert.alert("Click", "Se presionó Entrar ✅");

    if (!validate()) return;

    setLoading(true);
    try {
      const res = await fetch(SIGN_IN_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          password,
          returnSecureToken: true,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        Alert.alert("No se pudo", firebaseErrorToSpanish(data?.error?.message));
        return;
      }

      const session: AuthSession = {
        idToken: data.idToken,
        email: data.email,
        refreshToken: data.refreshToken,
        localId: data.localId,
      };

      await AsyncStorage.setItem("meetme_session", JSON.stringify(session));

      Alert.alert("Listo", "Sesión iniciada ✅");
      router.replace("/(tabs)"); // <- manda al Home real
    } catch (e) {
      Alert.alert("Error", "No se pudo conectar. Revisá tu internet.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meet Me</Text>

      <View style={styles.card}>
        <Text style={styles.h2}>Ingresar</Text>

        <Text style={styles.label}>Correo</Text>
        <TextInput
          style={styles.input}
          value={email}
          autoCapitalize="none"
          keyboardType="email-address"
          onChangeText={setEmail}
          placeholder="usuario@correo.com"
        />

        <Text style={styles.label}>Contraseña</Text>
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          placeholder="mínimo 6 caracteres"
          secureTextEntry
        />

        <Pressable
          onPress={handleLogin}
          disabled={loading}
          style={({ pressed }) => [
            styles.btn,
            pressed && { opacity: 0.85 },
            loading && { opacity: 0.6 },
          ]}
        >
          {loading ? (
            <ActivityIndicator />
          ) : (
            <Text style={styles.btnText}>Entrar</Text>
          )}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#12A7E3",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
  },
  title: { fontSize: 34, color: "white", fontWeight: "800", marginBottom: 20 },
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "white",
    borderRadius: 18,
    padding: 18,
  },
  h2: { fontSize: 20, fontWeight: "800", marginBottom: 12 },
  label: { marginTop: 10, marginBottom: 6, color: "#4b5563", fontWeight: "600" },
  input: { borderWidth: 1, borderColor: "#cbd5e1", borderRadius: 12, padding: 12, fontSize: 16 },
  btn: { marginTop: 18, backgroundColor: "#0EA5E9", padding: 14, borderRadius: 14, alignItems: "center" },
  btnText: { color: "white", fontWeight: "800", fontSize: 16 },
});
