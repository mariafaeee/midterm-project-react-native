import React, { useContext, useState } from "react";
import {
  View,
  TextInput,
  Pressable,
  Text,
  Modal,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import Toast from "react-native-toast-message";
import { ThemeContext } from "../context/ThemeContext";
import { JobContext } from "../context/JobContext";
import styles from "../styles/applicationFormStyles";

export default function ApplicationFormScreen({ route, navigation }: any) {
  const { theme } = useContext(ThemeContext);
  const { addAppliedJob } = useContext(JobContext);
  const { job, fromSaved } = route.params || {};

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [reason, setReason] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const validate = () => {
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanContact = contact.trim();
    const cleanReason = reason.trim();

    if (!cleanName) return "Name is required";
    if (cleanName.length < 2) return "Name must be at least 2 characters";
    if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) return "Invalid email";
    if (!/^\d{10,15}$/.test(cleanContact)) return "Contact must be 10-15 digits";
    if (!cleanReason) return "Reason is required";
    if (cleanReason.length < 10) return "Reason must be at least 10 characters";
    return "";
  };

  const clearForm = () => {
    setName("");
    setEmail("");
    setContact("");
    setReason("");
  };

  const submit = () => {
    const error = validate();
    if (error) {
      Toast.show({ type: "error", text1: error });
      return;
    }

    if (job) {
      addAppliedJob(job);
    }
    clearForm();
    setShowSuccessModal(true);
  };

  return (
    <>
      <KeyboardAvoidingView
        style={[styles.screen, { backgroundColor: theme.background }]}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <ScrollView
            style={styles.screen}
            contentContainerStyle={styles.container}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
          >
            <Pressable
              onPress={() => {
                if (navigation.canGoBack()) {
                  navigation.goBack();
                  return;
                }
                navigation.navigate("JobFinder");
              }}
              style={[styles.backButton, { borderColor: theme.border, backgroundColor: theme.surface }]}
            >
              <Ionicons name="chevron-back" size={18} color={theme.text} />
              <Text style={[styles.backButtonText, { color: theme.text }]}>Back</Text>
            </Pressable>

            <Text style={[styles.title, { color: theme.text }]}>Apply for Job</Text>
            <Text style={[styles.subtitle, { color: theme.mutedText }]}>Tell the employer why you are a strong fit</Text>

            <TextInput
              placeholder="Full Name"
              placeholderTextColor={theme.mutedText}
              value={name}
              onChangeText={setName}
              style={[styles.input, { borderColor: theme.border, backgroundColor: theme.inputBg, color: theme.text }]}
            />
            <TextInput
              placeholder="Email Address"
              placeholderTextColor={theme.mutedText}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              style={[styles.input, { borderColor: theme.border, backgroundColor: theme.inputBg, color: theme.text }]}
            />
            <TextInput
              placeholder="Contact Number"
              placeholderTextColor={theme.mutedText}
              value={contact}
              onChangeText={setContact}
              keyboardType="phone-pad"
              style={[styles.input, { borderColor: theme.border, backgroundColor: theme.inputBg, color: theme.text }]}
            />
            <TextInput
              placeholder="Why should we hire you?"
              placeholderTextColor={theme.mutedText}
              value={reason}
              onChangeText={setReason}
              style={[
                styles.input,
                styles.textarea,
                { borderColor: theme.border, backgroundColor: theme.inputBg, color: theme.text }
              ]}
              multiline
            />
            <Pressable style={[styles.button, { backgroundColor: theme.primary }]} onPress={submit}>
              <Text style={[styles.buttonText, { color: theme.primaryText }]}>Submit Application</Text>
            </Pressable>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>

      <Modal
        transparent
        visible={showSuccessModal}
        animationType="fade"
        onRequestClose={() => {
          setShowSuccessModal(false);
          if (fromSaved) {
            navigation.navigate("JobFinder");
            return;
          }
          if (navigation.canGoBack()) {
            navigation.goBack();
          }
        }}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: theme.surface }]}>
            <View style={styles.modalBody}>
              <Text style={[styles.modalTitle, { color: theme.text }]}>Application Submitted</Text>
              <Text style={[styles.modalMessage, { color: theme.mutedText }]}>
                Your application has been sent.
              </Text>
            </View>
            <Pressable
              style={[styles.modalButton, { borderTopColor: theme.border }]}
              onPress={() => {
                setShowSuccessModal(false);
                if (fromSaved) {
                  navigation.navigate("JobFinder");
                  return;
                }
                if (navigation.canGoBack()) {
                  navigation.goBack();
                }
              }}
            >
              <Text style={[styles.modalButtonText, { color: theme.primary }]}>Okay</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
}
