import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 16
  },
  header: {
    marginBottom: 14
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.5
  },
  subtitle: {
    marginTop: 4,
    fontSize: 14
  },
  listContent: {
    paddingBottom: 24
  },
  emptyWrap: {
    marginTop: 40,
    padding: 18,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center"
  },
  emptyText: {
    fontSize: 15,
    fontWeight: "600"
  },
  card: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    marginBottom: 12
  },
  company: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.4
  },
  jobTitle: {
    marginTop: 6,
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: -0.4
  },
  meta: {
    marginTop: 10,
    fontSize: 13
  },
  actionRow: {
    marginTop: 12,
    flexDirection: "row",
    gap: 8
  },
  actionButton: {
    flex: 1,
    borderRadius: 10,
    alignItems: "center",
    paddingVertical: 11,
    borderWidth: 1
  },
  actionButtonText: {
    fontSize: 15,
    fontWeight: "700"
  },
  deleteButtonText: {
    fontSize: 14,
    fontWeight: "600"
  },
  applyAgainButton: {
    marginTop: 12,
    borderRadius: 10,
    alignItems: "center",
    paddingVertical: 11
  },
  applyAgainText: {
    fontSize: 15,
    fontWeight: "700"
  },
  modalOverlay: {
    flex: 1
  }
});
