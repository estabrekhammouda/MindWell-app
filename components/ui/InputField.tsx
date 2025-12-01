import { TextInput } from "react-native";

export default function InputField({ placeholder, secureTextEntry = false }) {
  return (
    <TextInput
      placeholder={placeholder}
      secureTextEntry={secureTextEntry}
      style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
    />
  );
}
