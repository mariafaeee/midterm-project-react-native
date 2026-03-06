import { StyleSheet } from "react-native";

export default StyleSheet.create({
  screen: {
    flex: 1
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 28
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 6,
    paddingHorizontal: 10,
    marginBottom: 12
  },
  backButtonText: {
    marginLeft: 4,
    fontSize: 14,
    fontWeight: "600"
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.5,
    marginBottom: 6
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 16
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 12,
    marginBottom: 12,
    fontSize: 15
  },
  textarea: {
    minHeight: 112,
    textAlignVertical: "top"
  },
  button: {
    marginTop: 4,
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: "center"
  },
  buttonText: {
    fontSize: 15,
    fontWeight: "700"
  },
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
  modalButton: {
    borderTopWidth: 1,
    paddingVertical: 15,
    alignItems: "center"
  },
  modalButtonText: {
    fontSize: 17,
    fontWeight: "600"
  }
});
