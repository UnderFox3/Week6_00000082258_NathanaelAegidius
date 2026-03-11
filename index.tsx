import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { CustomTextInput, NIMInput } from "./input";

export default function Index() {
  const [name, setName] = useState("Name");
  const [nim, setNIM] = useState("NIM");

  const handleChangeMyName = (value: string) => {
    setName(value);
  };

  const handleChangeNIM = (value: string) => {
    setNIM(value);
  };

  return (
    <View style={styles.container}>
      <Text>
        {name} - {nim}
      </Text>
      <CustomTextInput input={name} onChange={handleChangeMyName} />
      <NIMInput input={nim} onChange={handleChangeNIM} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    gap: 8,
  },
});
