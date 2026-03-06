import React, { useContext, useState } from "react";
import { View, FlatList, Text } from "react-native";
import { JobContext } from "../context/JobContext";
import { ThemeContext } from "../context/ThemeContext";
import JobCard from "../components/JobCard";
import ConfirmModal from "../components/ConfirmModal";
import { Job } from "../types/job";
import styles from "../styles/savedJobsStyles";

export default function SavedJobsScreen({ navigation }: any) {
  const { savedJobs, removeJob } = useContext(JobContext);
  const { theme } = useContext(ThemeContext);
  const [jobToRemove, setJobToRemove] = useState<Job | null>(null);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Saved Jobs</Text>
        <Text style={[styles.subtitle, { color: theme.mutedText }]}>Track roles you are interested in</Text>
      </View>

      <FlatList
        data={savedJobs}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={[styles.emptyWrap, { borderColor: theme.border, backgroundColor: theme.surface }]}> 
            <Text style={[styles.emptyText, { color: theme.mutedText }]}>No saved jobs yet.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View>
            <JobCard
              job={item}
              onSave={() => setJobToRemove(item)}
              onApply={() =>
                navigation.navigate("ApplicationForm", {
                  job: item,
                  fromSaved: true
                })
              }
              isSaved
              saveLabel="Remove Job"
            />
          </View>
        )}
      />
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
    </View>
  );
}
