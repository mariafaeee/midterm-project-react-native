import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 10
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: -0.4,
    marginBottom: 2
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 10
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1
  },
  savedJobsButton: {
    marginBottom: 10,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  quickActionsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 10
  },
  quickActionCard: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 8
  },
  savedJobsButtonLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12
  },
  savedJobsIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center"
  },
  savedJobsLabel: {
    fontSize: 14,
    fontWeight: "700"
  },
  savedJobsHint: {
    fontSize: 11,
    marginTop: 2
  },
  filterScroll: {
    marginTop: 0,
    marginBottom: 6,
    flexGrow: 0,
    overflow: "visible"
  },
  filterRow: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    paddingVertical: 4,
    paddingLeft: 0,
    paddingRight: 18,
    overflow: "visible"
  },
  filterChip: {
    minWidth: 106,
    height: 42,
    paddingHorizontal: 16,
    borderRadius: 999,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  filterChipText: {
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 0
  },
  resultRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
    marginTop: 0
  },
  resultTitle: {
    fontSize: 20,
    fontWeight: "700",
    letterSpacing: -0.3
  },
  resultCount: {
    fontSize: 13,
    fontWeight: "500"
  },
  listContent: {
    paddingBottom: 24
  },
  emptyWrap: {
    marginTop: 8,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center"
  },
  emptyText: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center"
  }
});
