import React, { useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { calculateEmi, formatInr } from "../utils/emi";

export default function EmiScreen() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("10.5");
  const [years, setYears] = useState("3");

  const result = useMemo(
    () => calculateEmi(Number(amount), Number(rate), Number(years) * 12),
    [amount, rate, years]
  );

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Field label="Loan amount (₹)" value={amount} onChange={setAmount} />
      <Field label="Interest rate (% per year)" value={rate} onChange={setRate} />
      <Field label="Tenure (years)" value={years} onChange={setYears} />

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Monthly EMI</Text>
        <Text style={styles.emi}>{formatInr(result.emi)}</Text>
        <Row label="Total interest" value={formatInr(result.totalInterest)} />
        <Row label="Total payment" value={formatInr(result.totalPayment)} />
      </View>
    </ScrollView>
  );
}

function Field(props: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{props.label}</Text>
      <TextInput
        style={styles.input}
        keyboardType="decimal-pad"
        value={props.value}
        onChangeText={(t) => props.onChange(t.replace(/[^0-9.]/g, ""))}
      />
    </View>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12 },
  field: { gap: 4 },
  label: { fontSize: 13, color: "#555" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, fontSize: 16, backgroundColor: "#fff" },
  card: { marginTop: 12, padding: 16, borderRadius: 12, backgroundColor: "#eef3ff", gap: 8 },
  cardLabel: { fontSize: 13, color: "#555" },
  emi: { fontSize: 32, fontWeight: "700", color: "#1a3fb0" },
  row: { flexDirection: "row", justifyContent: "space-between" },
  rowLabel: { color: "#444" },
  rowValue: { fontWeight: "600" },
});
