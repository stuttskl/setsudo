import { View, Text } from "react-native";
import { Screen } from "../components/core/Screen";
import { useState } from "react";
import { TextInput } from "../components/core/TextInput";

function CreateEntryScreen() {
    const [text, onChangeText] = useState("Useless Text");

    return (
        <Screen>
            <Text>CreateEntryScreen</Text>
            <TextInput
                style={{ height: 40, margin: 12, borderWidth: 1, padding: 10 }}
                value={text}
                onChangeText={onChangeText}
            />
            <TextInput
                style={{ height: 40, margin: 12, borderWidth: 1, padding: 10 }}
                value={""}
                placeholder={"Entry here"}
                onChangeText={onChangeText}
            />
        </Screen>
    );
}

export default CreateEntryScreen;
