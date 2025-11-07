import { useScrollToTop } from "@react-navigation/native";
import { StatusBar as ExpoStatusBar } from "expo-status-bar";
import { KeyboardAvoidingView, Platform, View, ViewStyle } from "react-native";
import { useRef } from "react";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { SafeAreaView } from "react-native-safe-area-context"; // NOT from react-native
import { theme } from "../../ui-kit/theme";
import { spacing } from "../../ui-kit/spacing";

type ScreenProps = {
    children: React.ReactNode;
    scroll?: boolean;
    style?: ViewStyle;
    contentContainerStyle?: ViewStyle;
    keyboardOffset?: number;
};

export function Screen({ children, scroll = false, style, contentContainerStyle, keyboardOffset = 0 }: ScreenProps) {
    const scrollRef = useRef(null);
    useScrollToTop(scrollRef);

    return (
        <SafeAreaView
            style={[{ flex: 1, backgroundColor: theme.colors.background.main }, style]}
            edges={["left", "right", "bottom"]} // removing `top` for now cus theres too much space
        >
            <ExpoStatusBar translucent style="light" backgroundColor={theme.colors.background.main} />

            {scroll ? (
                <KeyboardAwareScrollView
                    ref={scrollRef}
                    contentContainerStyle={[{ paddingBottom: spacing.sm }, contentContainerStyle]}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                    bottomOffset={keyboardOffset}
                >
                    {children}
                </KeyboardAwareScrollView>
            ) : (
                <KeyboardAvoidingView
                    behavior={Platform.OS === "ios" ? "padding" : undefined}
                    keyboardVerticalOffset={keyboardOffset}
                    style={{ flex: 1 }}
                >
                    <View style={[{ flex: 1 }, contentContainerStyle]}>{children}</View>
                </KeyboardAvoidingView>
            )}
        </SafeAreaView>
    );
}
