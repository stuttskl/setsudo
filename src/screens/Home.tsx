import { useNavigation } from "@react-navigation/native";
import { View, Text, Pressable } from "react-native";
import { Calendar } from "react-native-calendars";
import { RootStackParamList } from "../nav/types";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Screen } from "../components/core/Screen";

function HomeScreen() {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    return (
        <Screen>
            <Text>Home Screen</Text>
            <View style={{}}>
                <Calendar
                    onDayPress={day => {
                        console.log("selected day", day);
                    }}
                />
                <Pressable
                    onPress={() => navigation.navigate("CreateEntry")}
                    style={{ backgroundColor: "orange", padding: 16 }}
                >
                    <Text>Add</Text>
                </Pressable>
            </View>
        </Screen>
    );
}

export default HomeScreen;
