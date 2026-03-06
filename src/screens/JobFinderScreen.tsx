import React, { useEffect, useState, useContext, useMemo } from "react";
import { SafeAreaView, View, FlatList, Pressable, Text, ScrollView, useWindowDimensions } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { fetchJobs } from "../api/jobsApi";
import { Job } from "../types/job";
import JobCard from "../components/JobCard";
import SearchBar from "../components/SearchBar";
import ConfirmModal from "../components/ConfirmModal";
import { JobContext } from "../context/JobContext";
import { ThemeContext } from "../context/ThemeContext";
import styles from "../styles/jobFinderStyles";

export default function JobFinderScreen({ navigation }: any) {
  const { width: screenWidth } = useWindowDimensions();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [search, setSearch] = useState("");
  const [selectedRole, setSelectedRole] = useState("All");
  const [jobToRemove, setJobToRemove] = useState<Job | null>(null);
  const { savedJobs, appliedJobs, saveJob, removeJob } = useContext(JobContext);
  const { theme, toggleTheme, isDark } = useContext(ThemeContext);

  useEffect(() => {
    loadJobs();
  }, []);

  useEffect(() => {
    if (selectedRole === "All") {
      return;
    }

    const roleStillExists = jobs.some(job => {
      const role = selectedRole.toLowerCase();
      const inTitle = job.title.toLowerCase().includes(role);
      const inCategory = (job.mainCategory || "").toLowerCase().includes(role);
      const inTags = (job.tags || []).some(tag => tag.toLowerCase().includes(role));

      return inTitle || inCategory || inTags;
    });

    if (!roleStillExists) {
      setSelectedRole("All");
    }
  }, [jobs, selectedRole]);

  useEffect(() => {
    if (search.trim().length > 0 && selectedRole !== "All") {
      setSelectedRole("All");
    }
  }, [search, selectedRole]);

  const loadJobs = async () => {
    const data = await fetchJobs();
    setJobs(data);
  };

  const dynamicRoleFilters = useMemo(() => {
    const roles = Array.from(
      new Set(
        jobs.flatMap(job => {
          const detectedRoles = ["Engineer", "Architect", "Designer", "Product", "Data", "Manager", "Sales"];

          return detectedRoles.filter(role => {
            const normalizedRole = role.toLowerCase();
            const inTitle = job.title.toLowerCase().includes(normalizedRole);
            const inCategory = (job.mainCategory || "").toLowerCase().includes(normalizedRole);
            const inTags = (job.tags || []).some(tag => tag.toLowerCase().includes(normalizedRole));

            return inTitle || inCategory || inTags;
          });
        })
      )
    ).sort((a, b) => a.localeCompare(b));

    return ["All", ...roles];
  }, [jobs]);

  const filtered = jobs.filter(job => {
    const query = search.toLowerCase().trim();
    const matchesSearch =
      job.title.toLowerCase().includes(query) ||
      (job.company || "").toLowerCase().includes(query);

    const role = selectedRole.toLowerCase();
    const inTitle = job.title.toLowerCase().includes(role);
    const inCategory = (job.mainCategory || "").toLowerCase().includes(role);
    const inTags = (job.tags || []).some(tag => tag.toLowerCase().includes(role));
    const matchesRole = selectedRole === "All" || inTitle || inCategory || inTags;

    return matchesSearch && matchesRole;
  });

  const onToggleSave = (job: Job) => {
    const isSaved = savedJobs.some(saved => saved.id === job.id);
    if (isSaved) {
      setJobToRemove(job);
      return;
    }
    saveJob(job);
  };

  const chipWidth = Math.floor((screenWidth - 36 - 20) / 3);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={styles.headerRow}>
        <View>
          <Text allowFontScaling={false} style={[styles.title, { color: theme.text }]}>
            Find Your Next Job
          </Text>
          <Text allowFontScaling={false} style={[styles.subtitle, { color: theme.mutedText }]}>
            Curated roles for your skills
          </Text>
        </View>

        <View style={styles.headerActions}>
          <Pressable
            onPress={toggleTheme}
            style={[styles.iconButton, { backgroundColor: theme.surface, borderColor: theme.border }]}
          >
            <Ionicons
              name={isDark ? "sunny-outline" : "moon-outline"}
              size={20}
              color={theme.text}
            />
          </Pressable>
        </View>
        </View>

        <SearchBar value={search} onChange={setSearch} />
        <View style={styles.quickActionsRow}>
          <Pressable
            onPress={() => navigation.navigate("SavedJobs")}
            style={[styles.quickActionCard, { backgroundColor: theme.surface, borderColor: theme.border }]}
          >
            <View style={[styles.savedJobsIconWrap, { backgroundColor: theme.chipBg }]}>
              <Ionicons
                name={savedJobs.length > 0 ? "bookmark" : "bookmark-outline"}
                size={18}
                color={theme.text}
              />
            </View>
            <View>
              <Text allowFontScaling={false} style={[styles.savedJobsLabel, { color: theme.text }]}>
                Saved Jobs
              </Text>
              <Text allowFontScaling={false} style={[styles.savedJobsHint, { color: theme.mutedText }]}>
                {savedJobs.length} saved
              </Text>
            </View>
          </Pressable>
          <Pressable
            onPress={() => navigation.navigate("AppliedJobs")}
            style={[styles.quickActionCard, { backgroundColor: theme.surface, borderColor: theme.border }]}
          >
            <View style={[styles.savedJobsIconWrap, { backgroundColor: theme.chipBg }]}>
              <Ionicons name="checkmark-done-outline" size={18} color={theme.text} />
            </View>
            <View>
              <Text allowFontScaling={false} style={[styles.savedJobsLabel, { color: theme.text }]}>
                Applied Jobs
              </Text>
              <Text allowFontScaling={false} style={[styles.savedJobsHint, { color: theme.mutedText }]}>
                {appliedJobs.length} applied
              </Text>
            </View>
          </Pressable>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterRow}
        >
          {dynamicRoleFilters.map(filter => {
            const isActive = selectedRole === filter;
            const activeBg = isDark ? "#F3F4F6" : "#111827";
            const activeText = isDark ? "#111827" : "#FFFFFF";
            const inactiveBg = isDark ? "#17181A" : "#FFFFFF";
            const inactiveText = isDark ? "#F3F4F6" : "#111827";
            return (
              <Pressable
                key={filter}
                onPress={() => setSelectedRole(filter)}
                style={[
                  styles.filterChip,
                  { width: chipWidth },
                  {
                    borderColor: theme.border,
                    backgroundColor: isActive ? activeBg : inactiveBg
                  }
                ]}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    { color: isActive ? activeText : inactiveText }
                  ]}
                >
                  {filter}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.resultRow}>
          <Text style={[styles.resultTitle, { color: theme.text }]}>Available Jobs</Text>
          <Text style={[styles.resultCount, { color: theme.mutedText }]}>{filtered.length} jobs found</Text>
        </View>

        <FlatList
          data={filtered}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={[styles.emptyWrap, { borderColor: theme.border, backgroundColor: theme.surface }]}>
              <Text style={[styles.emptyText, { color: theme.mutedText }]}>
                No jobs found. Try another keyword.
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <JobCard
              job={item}
              onSave={() => onToggleSave(item)}
              onApply={() => navigation.navigate("ApplicationForm", { job: item })}
              isSaved={savedJobs.some(j => j.id === item.id)}
            />
          )}
        />
      </View>
      <ConfirmModal
        visible={!!jobToRemove}
        title="Remove Saved Job"
        message="Are you sure you want to remove this in your saved jobs?"
        confirmText="Remove"
        onCancel={() => setJobToRemove(null)}
        onConfirm={() => {
          if (jobToRemove) {
            removeJob(jobToRemove.id);
          }
          setJobToRemove(null);
        }}
      />
    </SafeAreaView>
  );
}
