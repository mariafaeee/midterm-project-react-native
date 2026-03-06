import React, { useContext } from "react";
import { View, TextInput, StyleSheet } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { ThemeContext } from "../context/ThemeContext";

interface Props {
  value: string;
  onChange: (text: string) => void;
}

export default function SearchBar({ value, onChange }: Props) {
  const { theme } = useContext(ThemeContext);

  return (
    <View style={[styles.container, { borderColor: theme.border, backgroundColor: theme.inputBg }]}>
      <Ionicons name="search-outline" size={18} color={theme.mutedText} />
      <TextInput
        placeholder="Search jobs..."
        placeholderTextColor={theme.mutedText}
        value={value}
        onChangeText={onChange}
        allowFontScaling={false}
        style={[styles.input, { color: theme.text }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
    borderWidth: 1,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    height: 44
  },
  input: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14
  }
});

