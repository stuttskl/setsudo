import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootStackParamList } from "./nav/types";
import HomeTabs from "./nav/TabBar";
import CreateEntryScreen from "./screens/CreateEntry";

export default function App() {
    return (
        <NavigationContainer>
            <RootStack />
        </NavigationContainer>
    );
}

const Stack = createNativeStackNavigator<RootStackParamList>();

function RootStack() {
    return (
        <Stack.Navigator initialRouteName="Home">
            <Stack.Screen name="Home" component={HomeTabs} />
            <Stack.Screen name="CreateEntry" component={CreateEntryScreen} />
        </Stack.Navigator>
    );
}
