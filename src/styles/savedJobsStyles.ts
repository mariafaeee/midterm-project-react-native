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
    letterSpacing: -0.6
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
  }
});
