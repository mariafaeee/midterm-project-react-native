import React, { useContext } from "react";
import { Modal, Pressable, Text, View, StyleSheet } from "react-native";
import { ThemeContext } from "../context/ThemeContext";

interface Props {
  visible: boolean;
  title: string;
  message: string;
  cancelText?: string;
  confirmText?: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function ConfirmModal({
  visible,
  title,
  message,
  cancelText = "Cancel",
  confirmText = "Confirm",
  onCancel,
  onConfirm
}: Props) {
  const { theme } = useContext(ThemeContext);

  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onCancel}>
      <View style={styles.modalOverlay}>
        <View style={[styles.modalCard, { backgroundColor: theme.surface }]}>
          <View style={styles.modalBody}>
            <Text style={[styles.modalTitle, { color: theme.text }]}>{title}</Text>
            <Text style={[styles.modalMessage, { color: theme.mutedText }]}>{message}</Text>
          </View>
          <View style={[styles.modalActions, { borderTopColor: theme.border }]}>
            <Pressable
              style={[styles.modalActionButton, { borderRightColor: theme.border }]}
              onPress={onCancel}
            >
              <Text style={[styles.modalCancelText, { color: theme.mutedText }]}>{cancelText}</Text>
            </Pressable>
            <Pressable style={styles.modalActionButton} onPress={onConfirm}>
              <Text style={[styles.modalConfirmText, { color: theme.primary }]}>{confirmText}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(17, 24, 39, 0.38)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 22
  },
  modalCard: {
    width: "100%",
    maxWidth: 320,
    borderRadius: 18,
    overflow: "hidden"
  },
  modalBody: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 18,
    alignItems: "center"
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 8,
    textAlign: "center"
  },
  modalMessage: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center"
  },
  modalActions: {
    borderTopWidth: 1,
    flexDirection: "row"
  },
  modalActionButton: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 15
  },
  modalCancelText: {
    fontSize: 16,
    fontWeight: "600"
  },
  modalConfirmText: {
    fontSize: 16,
    fontWeight: "700"
  }
});
