import { useRoute } from "@react-navigation/native";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Dashboard() {
  const route = useRoute<any>();
  const data = route.params?.data ?? {};
  console.log(data, "data");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>

      <View style={styles.card}>
        <Row label="Name" value={data.name ?? "Sandeep Kumar"} />
        <Row label="ID" value={data.id ?? "sandeep"} />
        <Row label="Mobile" value={data.mobile ?? "8789913840"} />
        <Row label="Total Students" value={data.totalStudents ?? "90"} />
        <Row label="Boys" value={data.boys ?? "50"} />
        <Row label="Girls" value={data.girls ?? "40"} />
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

function Row({ label, value }: { label: string; value: any }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{String(value)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "600", marginBottom: 12 },
  card: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#f7f7f7",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  button: {
    width: "100%",
    height: 48,
    borderRadius: 8,
    backgroundColor: "#007AFF",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomColor: "#eee",
    borderBottomWidth: 1,
  },
  label: { color: "#555" },
  value: { fontWeight: "600" },
  logoutText:
    { color: "#fff", fontWeight: "600" },
});
