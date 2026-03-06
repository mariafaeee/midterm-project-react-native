import React, { useContext } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Job } from "../types/job";
import { ThemeContext } from "../context/ThemeContext";

interface Props {
  job: Job;
  onSave: () => void;
  onApply: () => void;
  isSaved?: boolean;
  saveLabel?: string;
}

export default function JobCard({ job, onSave, onApply, isSaved, saveLabel }: Props) {
  const { theme } = useContext(ThemeContext);
  const label = saveLabel || (isSaved ? "Saved" : "Save Job");
  const useSavedStyle = isSaved && !saveLabel;

  return (
    <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <View style={styles.headerRow}>
        <Text style={[styles.company, { color: theme.mutedText }]} numberOfLines={1}>
          {job.company}
        </Text>
        <Ionicons
          name={isSaved ? "bookmark" : "bookmark-outline"}
          size={20}
          color={isSaved ? theme.primary : theme.mutedText}
        />
      </View>
      <Text style={[styles.title, { color: theme.text }]} numberOfLines={2}>
        {job.title}
      </Text>

      <View style={styles.metaRow}>
        <View style={[styles.chip, { backgroundColor: theme.chipBg }]}>
          <Text style={[styles.chipText, { color: theme.chipText }]}>{job.salary || "Not specified"}</Text>
        </View>
        <View style={[styles.chip, { backgroundColor: theme.chipBg }]}>
          <Text style={[styles.chipText, { color: theme.chipText }]}>{job.location || "Remote"}</Text>
        </View>
      </View>

      <View style={styles.row}>
        <Pressable
          style={[
            styles.button,
            styles.saveButton,
            { backgroundColor: theme.surface, borderColor: useSavedStyle ? theme.primary : theme.border }
          ]}
          onPress={onSave}
        >
          <Text style={{ color: useSavedStyle ? theme.primary : theme.text, fontWeight: "700" }}>
            {label}
          </Text>
        </Pressable>
        <Pressable style={[styles.button, { backgroundColor: theme.primary }]} onPress={onApply}>
          <Text style={{ color: theme.primaryText, fontWeight: "700" }}>Apply</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 14,
    borderWidth: 1,
    borderRadius: 14,
    marginBottom: 12
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4
  },
  company: {
    flex: 1,
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.4
  },
  title: {
    fontSize: 21,
    fontWeight: "800",
    lineHeight: 27,
    letterSpacing: -0.4
  },
  metaRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 10,
    marginBottom: 12
  },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 999
  },
  chipText: {
    fontSize: 12,
    fontWeight: "600"
  },
  row: {
    flexDirection: "row",
    gap: 10
  },
  button: {
    flex: 1,
    paddingVertical: 11,
    borderWidth: 1,
    borderRadius: 10,
    alignItems: "center"
  },
  saveButton: {
    backgroundColor: "transparent"
  }
});
