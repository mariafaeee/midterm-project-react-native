import React, { useContext, useState } from "react";
import { View, FlatList, Text, Pressable } from "react-native";
import { Job } from "../types/job";
import { JobContext } from "../context/JobContext";
import { ThemeContext } from "../context/ThemeContext";
import ConfirmModal from "../components/ConfirmModal";
import styles from "../styles/appliedJobsStyles";

export default function AppliedJobsScreen({ navigation }: any) {
  const { appliedJobs, removeAppliedJob } = useContext(JobContext);
  const { theme } = useContext(ThemeContext);
  const [showApplyAgainModal, setShowApplyAgainModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const openApplyAgainModal = (job: Job) => {
    setSelectedJob(job);
    setShowApplyAgainModal(true);
  };

  const closeApplyAgainModal = () => {
    setShowApplyAgainModal(false);
    setSelectedJob(null);
  };

  const openDeleteModal = (job: Job) => {
    setSelectedJob(job);
    setShowDeleteModal(true);
  };

  const closeDeleteModal = () => {
    setShowDeleteModal(false);
    setSelectedJob(null);
  };

  return (
    <>
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>Applied Jobs</Text>
          <Text style={[styles.subtitle, { color: theme.mutedText }]}>Jobs you already applied to</Text>
        </View>

        <FlatList
          data={appliedJobs}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={[styles.emptyWrap, { borderColor: theme.border, backgroundColor: theme.surface }]}>
              <Text style={[styles.emptyText, { color: theme.mutedText }]}>No applications yet.</Text>
            </View>
          }
          renderItem={({ item }) => (
            <View style={[styles.card, { borderColor: theme.border, backgroundColor: theme.surface }]}>
              <Text style={[styles.company, { color: theme.mutedText }]} numberOfLines={1}>
                {item.company}
              </Text>
              <Text style={[styles.jobTitle, { color: theme.text }]} numberOfLines={2}>
                {item.title}
              </Text>
              <Text style={[styles.meta, { color: theme.mutedText }]} numberOfLines={1}>
                {item.salary || "Not specified"} - {item.location || "Remote"}
              </Text>
              <View style={styles.actionRow}>
                <Pressable
                  onPress={() => openApplyAgainModal(item)}
                  style={[styles.actionButton, { backgroundColor: theme.primary }]}
                >
                  <Text style={[styles.actionButtonText, { color: theme.primaryText }]}>Apply Again</Text>
                </Pressable>
                <Pressable
                  onPress={() => openDeleteModal(item)}
                  style={[styles.actionButton, { backgroundColor: theme.surface, borderColor: theme.border }]}
                >
                  <Text style={[styles.deleteButtonText, { color: theme.text }]}>Delete Application</Text>
                </Pressable>
              </View>
            </View>
          )}
        />
      </View>

      <ConfirmModal
        visible={showApplyAgainModal}
        title="Apply Again"
        message="Are you sure you want to apply again"
        confirmText="Continue"
        onCancel={closeApplyAgainModal}
        onConfirm={() => {
          if (selectedJob) {
            navigation.navigate("ApplicationForm", {
              job: selectedJob,
              fromApplied: true
            });
          }
          closeApplyAgainModal();
        }}
      />
      <ConfirmModal
        visible={showDeleteModal}
        title="Delete Application"
        message="Are you sure you want to delete your application"
        confirmText="Delete"
        onCancel={closeDeleteModal}
        onConfirm={() => {
          if (selectedJob) {
            removeAppliedJob(selectedJob.id);
          }
          closeDeleteModal();
        }}
      />
    </>
  );
}
