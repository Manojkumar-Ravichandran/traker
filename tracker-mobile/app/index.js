import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  RefreshControl,
} from "react-native";
import API from "../services/api";

const emptyForm = {
  fromKm: "",
  toKm: "",
  petrol: "",
  otherExpenses: "",
  earning: "",
  totalHours: "",
};

export default function Home() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const fetchEntries = async () => {
    try {
      const res = await API.get("/entries");
      setEntries(res.data.data || []);
    } catch (error) {
      console.error("Error fetching entries:", error);
      Alert.alert("Error", "Could not fetch entries. Check backend connection.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchEntries();
  };

  const handleChange = (name, value) => {
    setForm({ ...form, [name]: value });
  };

  const handleEdit = (entry) => {
    setEditingId(entry._id);
    setForm({
      fromKm: entry.fromKm?.toString() || "",
      toKm: entry.toKm?.toString() || "",
      petrol: entry.petrol?.toString() || "",
      otherExpenses: entry.otherExpenses?.toString() || "",
      earning: entry.earning?.toString() || "",
      totalHours: entry.totalHours?.toString() || "",
    });
    // Scroll to top usually handled explicitly, assuming user scrolls up
  };

  const handleDelete = (id) => {
    Alert.alert("Delete Entry", "Are you sure you want to delete this?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await API.delete(`/entries/${id}`);
            fetchEntries();
          } catch (error) {
            Alert.alert("Error", "Failed to delete entry.");
          }
        },
      },
    ]);
  };

  const handleSubmit = async () => {
    if (!form.fromKm) {
      Alert.alert("Validation", "From KM is required");
      return;
    }

    const payload = {
      date: new Date(),
      fromKm: Number(form.fromKm),
      toKm: form.toKm ? Number(form.toKm) : null,
      petrol: Number(form.petrol) || 0,
      otherExpenses: Number(form.otherExpenses) || 0,
      earning: Number(form.earning) || 0,
      totalHours: Number(form.totalHours) || 0,
    };

    try {
      if (editingId) {
        await API.put(`/entries/${editingId}`, payload);
      } else {
        await API.post("/entries", payload);
      }
      setForm(emptyForm);
      setEditingId(null);
      fetchEntries();
    } catch (error) {
      console.error("Error saving entry:", error);
      Alert.alert("Error", "Could not save entry.");
    }
  };

  const totalEarning = entries.reduce((s, e) => s + (e.earning || 0), 0);
  const totalProfit = entries.reduce((s, e) => s + (e.profit || 0), 0);
  const totalKm = entries.reduce((s, e) => s + (e.totalKm || 0), 0);

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.logoIcon}>🚗</Text>
      <Text style={styles.logoText}>Traker</Text>
    </View>
  );

  const renderSummary = () => (
    <View style={styles.summaryGrid}>
      <View style={styles.summaryCard}>
        <Text style={styles.summaryIcon}>📍</Text>
        <View>
          <Text style={styles.summaryLabel}>Total KM</Text>
          <Text style={styles.summaryValue}>{totalKm.toFixed(1)}</Text>
        </View>
      </View>
      <View style={styles.summaryCard}>
        <Text style={styles.summaryIcon}>💰</Text>
        <View>
          <Text style={styles.summaryLabel}>Earning</Text>
          <Text style={styles.summaryValue}>₹{totalEarning}</Text>
        </View>
      </View>
      <View style={[styles.summaryCard, totalProfit >= 0 ? styles.summaryProfit : styles.summaryLoss]}>
        <Text style={styles.summaryIcon}>{totalProfit >= 0 ? "📈" : "📉"}</Text>
        <View>
          <Text style={styles.summaryLabel}>Net Profit</Text>
          <Text style={styles.summaryValue}>{totalProfit >= 0 ? "+" : ""}₹{totalProfit}</Text>
        </View>
      </View>
    </View>
  );

  const renderForm = () => (
    <View style={styles.formContainer}>
      <Text style={styles.sectionTitle}>{editingId ? "Edit Entry" : "New Entry"}</Text>
      
      <View style={styles.inputRow}>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>From KM</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. 1200"
            placeholderTextColor="#8890a4"
            keyboardType="numeric"
            value={form.fromKm}
            onChangeText={(v) => handleChange("fromKm", v)}
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>To KM (opt)</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. 1380"
            placeholderTextColor="#8890a4"
            keyboardType="numeric"
            value={form.toKm}
            onChangeText={(v) => handleChange("toKm", v)}
          />
        </View>
      </View>

      <View style={styles.inputRow}>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Petrol (₹)</Text>
          <TextInput
            style={styles.input}
            placeholder="0"
            placeholderTextColor="#8890a4"
            keyboardType="numeric"
            value={form.petrol}
            onChangeText={(v) => handleChange("petrol", v)}
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Expenses (₹)</Text>
          <TextInput
            style={styles.input}
            placeholder="0"
            placeholderTextColor="#8890a4"
            keyboardType="numeric"
            value={form.otherExpenses}
            onChangeText={(v) => handleChange("otherExpenses", v)}
          />
        </View>
      </View>

      <View style={styles.inputRow}>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Earning (₹)</Text>
          <TextInput
            style={styles.input}
            placeholder="0"
            placeholderTextColor="#8890a4"
            keyboardType="numeric"
            value={form.earning}
            onChangeText={(v) => handleChange("earning", v)}
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Total Hours</Text>
          <TextInput
            style={styles.input}
            placeholder="0"
            placeholderTextColor="#8890a4"
            keyboardType="numeric"
            value={form.totalHours}
            onChangeText={(v) => handleChange("totalHours", v)}
          />
        </View>
      </View>

      <View style={styles.formActions}>
        {editingId && (
          <TouchableOpacity 
            style={[styles.btn, styles.btnSecondary]} 
            onPress={() => { setEditingId(null); setForm(emptyForm); }}
          >
            <Text style={styles.btnSecondaryText}>Cancel</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={[styles.btn, styles.btnPrimary]} onPress={handleSubmit}>
          <Text style={styles.btnPrimaryText}>{editingId ? "Update Entry" : "Save Entry"}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardDate}>
          {new Date(item.date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
          })}
        </Text>
        <View style={[styles.statusBadge, item.status === "COMPLETED" ? styles.statusCompleted : styles.statusProgress]}>
          <Text style={[styles.statusText, item.status === "COMPLETED" ? styles.statusCompletedText : styles.statusProgressText]}>
            {item.status === "COMPLETED" ? "Completed" : "In Progress"}
          </Text>
        </View>
      </View>

      <View style={styles.cardStats}>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Distance</Text>
          <Text style={styles.statValue}>{item.totalKm} km</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Petrol</Text>
          <Text style={styles.statValue}>₹{item.petrol}</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Earning</Text>
          <Text style={styles.statValue}>₹{item.earning}</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Hours</Text>
          <Text style={styles.statValue}>{item.totalHours}h</Text>
        </View>
      </View>

      <View style={styles.profitRow}>
        <Text style={styles.profitLabel}>Net Profit</Text>
        <Text style={[styles.profitValue, item.profit >= 0 ? styles.positiveText : styles.negativeText]}>
          {item.profit >= 0 ? "+" : ""}₹{item.profit}
        </Text>
      </View>

      <View style={styles.cardActions}>
        <TouchableOpacity style={[styles.btnAction, styles.btnEdit]} onPress={() => handleEdit(item)}>
          <Text style={styles.btnEditText}>✏️ Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btnAction, styles.btnDelete]} onPress={() => handleDelete(item._id)}>
          <Text style={styles.btnDeleteText}>🗑️ Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6c63ff" />
        <Text style={styles.loadingText}>Loading tracking data...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.keyboardView}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {renderHeader()}
      <FlatList
        data={entries}
        keyExtractor={(item) => item._id}
        ListHeaderComponent={
          <>
            {renderSummary()}
            {renderForm()}
            <Text style={[styles.sectionTitle, { marginTop: 15, marginBottom: 10 }]}>Entries</Text>
          </>
        }
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor="#6c63ff" />}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📋</Text>
            <Text style={styles.emptyText}>No entries yet. Add your first ride above!</Text>
          </View>
        }
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardView: { flex: 1, backgroundColor: "#0f1117" },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0f1117",
  },
  loadingText: { color: "#8890a4", marginTop: 10 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    paddingTop: Platform.OS === 'ios' ? 50 : 30, // SafeArea substitute
    backgroundColor: "#181c27",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.07)",
  },
  logoIcon: { fontSize: 24, marginRight: 8 },
  logoText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#6c63ff", // Approximation of gradient
  },
  listContent: { padding: 15, paddingBottom: 40 },
  
  // Summary Grid
  summaryGrid: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20, gap: 10 },
  summaryCard: {
    flex: 1,
    backgroundColor: "#181c27",
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
    flexDirection: "column",
    alignItems: "flex-start",
  },
  summaryProfit: { backgroundColor: "rgba(34,213,138,0.08)", borderColor: "rgba(34,213,138,0.2)" },
  summaryLoss: { backgroundColor: "rgba(255,83,112,0.08)", borderColor: "rgba(255,83,112,0.2)" },
  summaryIcon: { fontSize: 20, marginBottom: 4 },
  summaryLabel: { fontSize: 10, color: "#8890a4", textTransform: "uppercase", fontWeight: "600" },
  summaryValue: { fontSize: 16, fontWeight: "bold", color: "#e8eaf0", marginTop: 2 },

  // Form
  formContainer: {
    backgroundColor: "#181c27",
    borderRadius: 16,
    padding: 15,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
  },
  sectionTitle: { fontSize: 13, fontWeight: "bold", color: "#8890a4", textTransform: "uppercase", marginBottom: 12 },
  inputRow: { flexDirection: "row", gap: 10, marginBottom: 10 },
  inputGroup: { flex: 1 },
  inputLabel: { fontSize: 12, color: "#8890a4", marginBottom: 4, fontWeight: "500" },
  input: {
    backgroundColor: "#1e2335",
    borderRadius: 8,
    padding: 10,
    color: "#e8eaf0",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  formActions: { flexDirection: "row", gap: 10, marginTop: 10 },
  btn: { flex: 1, borderRadius: 8, padding: 12, alignItems: "center", justifyContent: "center" },
  btnPrimary: { backgroundColor: "#6c63ff" },
  btnSecondary: { backgroundColor: "#1e2335", borderWidth: 1, borderColor: "rgba(255,255,255,0.1)" },
  btnPrimaryText: { color: "#fff", fontWeight: "bold", fontSize: 14 },
  btnSecondaryText: { color: "#e8eaf0", fontWeight: "bold", fontSize: 14 },

  // Card
  card: {
    backgroundColor: "#181c27",
    borderRadius: 16,
    padding: 15,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
    marginBottom: 12,
  },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  cardDate: { fontSize: 15, fontWeight: "600", color: "#e8eaf0" },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, borderWidth: 1 },
  statusCompleted: { backgroundColor: "rgba(34,213,138,0.12)", borderColor: "rgba(34,213,138,0.25)" },
  statusProgress: { backgroundColor: "rgba(255,183,0,0.1)", borderColor: "rgba(255,183,0,0.25)" },
  statusText: { fontSize: 10, fontWeight: "bold", textTransform: "uppercase" },
  statusCompletedText: { color: "#22d58a" },
  statusProgressText: { color: "#ffb300" },

  cardStats: { flexDirection: "row", flexWrap: "wrap", marginBottom: 10, marginLeft: -2, marginRight: -2 },
  stat: { width: "25%", paddingHorizontal: 2, marginBottom: 5 },
  statLabel: { fontSize: 10, color: "#8890a4", textTransform: "uppercase", marginBottom: 2 },
  statValue: { fontSize: 14, fontWeight: "bold", color: "#e8eaf0" },

  profitRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#1e2335",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 12,
  },
  profitLabel: { fontSize: 13, color: "#8890a4", fontWeight: "500" },
  profitValue: { fontSize: 16, fontWeight: "bold" },
  positiveText: { color: "#22d58a" },
  negativeText: { color: "#ff5370" },

  cardActions: { flexDirection: "row", gap: 8 },
  btnAction: { flex: 1, padding: 8, borderRadius: 8, alignItems: "center", borderWidth: 1 },
  btnEdit: { backgroundColor: "rgba(108,99,255,0.1)", borderColor: "rgba(108,99,255,0.2)" },
  btnEditText: { color: "#8b85ff", fontWeight: "bold", fontSize: 12 },
  btnDelete: { backgroundColor: "rgba(255,83,112,0.08)", borderColor: "rgba(255,83,112,0.2)" },
  btnDeleteText: { color: "#ff5370", fontWeight: "bold", fontSize: 12 },

  // Empty State
  emptyState: { alignItems: "center", justifyContent: "center", paddingVertical: 40 },
  emptyIcon: { fontSize: 40, marginBottom: 10 },
  emptyText: { color: "#8890a4", fontSize: 14 },
});