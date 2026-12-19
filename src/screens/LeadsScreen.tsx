import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Alert, FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import Chip from "../components/Chip";
import { loadLeads, saveLeads } from "../storage";
import { LEAD_STATUSES, LOAN_TYPES, type Lead, type LeadStatus, type LoanType } from "../types";
import { formatInr } from "../utils/emi";

type Filter = LeadStatus | "All";

export default function LeadsScreen() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [filter, setFilter] = useState<Filter>("All");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");
  const [loanType, setLoanType] = useState<LoanType>("Personal");

  useEffect(() => {
    loadLeads().then((stored) => {
      setLeads(stored);
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (loaded) saveLeads(leads);
  }, [leads, loaded]);

  const addLead = useCallback(() => {
    if (name.trim().length < 2) return Alert.alert("Enter the lead's name");
    if (!/^[6-9]\d{9}$/.test(phone)) return Alert.alert("Enter a valid 10-digit Indian mobile number");
    const amt = Number(amount);
    if (!(amt > 0)) return Alert.alert("Enter a loan amount");

    const lead: Lead = {
      id: String(Date.now()),
      name: name.trim(),
      phone,
      loanType,
      amount: amt,
      status: "New",
      createdAt: Date.now(),
    };
    setLeads((prev) => [lead, ...prev]);
    setName("");
    setPhone("");
    setAmount("");
  }, [name, phone, amount, loanType]);

  const advanceStatus = (id: string) =>
    setLeads((prev) =>
      prev.map((l) => {
        if (l.id !== id) return l;
        const next = LEAD_STATUSES[(LEAD_STATUSES.indexOf(l.status) + 1) % LEAD_STATUSES.length];
        return { ...l, status: next };
      })
    );

  const removeLead = (id: string) => setLeads((prev) => prev.filter((l) => l.id !== id));

  const visible = useMemo(() => (filter === "All" ? leads : leads.filter((l) => l.status === filter)), [leads, filter]);

  return (
    <FlatList
      data={visible}
      keyExtractor={(l) => l.id}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.container}
      ListHeaderComponent={
        <View style={styles.form}>
          <TextInput style={styles.input} placeholder="Name" value={name} onChangeText={setName} />
          <TextInput
            style={styles.input}
            placeholder="Mobile number"
            keyboardType="number-pad"
            maxLength={10}
            value={phone}
            onChangeText={(t) => setPhone(t.replace(/\D/g, ""))}
          />
          <TextInput
            style={styles.input}
            placeholder="Loan amount (₹)"
            keyboardType="number-pad"
            value={amount}
            onChangeText={(t) => setAmount(t.replace(/\D/g, ""))}
          />
          <View style={styles.chips}>
            {LOAN_TYPES.map((t) => (
              <Chip key={t} label={t} selected={loanType === t} onPress={() => setLoanType(t)} />
            ))}
          </View>
          <Pressable style={styles.button} onPress={addLead}>
            <Text style={styles.buttonText}>Add lead</Text>
          </Pressable>

          <Text style={styles.heading}>Leads ({visible.length})</Text>
          <View style={styles.chips}>
            {(["All", ...LEAD_STATUSES] as Filter[]).map((s) => (
              <Chip key={s} label={s} selected={filter === s} onPress={() => setFilter(s)} />
            ))}
          </View>
        </View>
      }
      ListEmptyComponent={<Text style={styles.empty}>No leads yet.</Text>}
      renderItem={({ item }) => (
        <View style={styles.leadCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.leadName}>{item.name}</Text>
            <Text style={styles.leadMeta}>
              {item.loanType} loan · {formatInr(item.amount)} · {item.phone}
            </Text>
          </View>
          <Pressable onPress={() => advanceStatus(item.id)} style={styles.statusBtn}>
            <Text style={styles.statusText}>{item.status}</Text>
          </Pressable>
          <Pressable onPress={() => removeLead(item.id)} hitSlop={8}>
            <Text style={styles.delete}>✕</Text>
          </Pressable>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 10 },
  form: { gap: 10, marginBottom: 6 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, fontSize: 16, backgroundColor: "#fff" },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  button: { backgroundColor: "#1a3fb0", padding: 12, borderRadius: 8, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "600", fontSize: 16 },
  heading: { fontSize: 18, fontWeight: "700", marginTop: 8 },
  empty: { textAlign: "center", color: "#777", marginTop: 20 },
  leadCard: { flexDirection: "row", alignItems: "center", gap: 10, padding: 12, borderRadius: 10, backgroundColor: "#fff", borderWidth: 1, borderColor: "#e3e3e3" },
  leadName: { fontSize: 16, fontWeight: "600" },
  leadMeta: { fontSize: 12, color: "#666", marginTop: 2 },
  statusBtn: { backgroundColor: "#eef3ff", paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12 },
  statusText: { color: "#1a3fb0", fontWeight: "600", fontSize: 12 },
  delete: { color: "#b00020", fontSize: 16 },
});
