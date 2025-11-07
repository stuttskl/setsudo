import React, { useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    TextInput as RNTextInput,
    TextInputProps,
    StyleProp,
    TextStyle,
    ViewStyle
} from "react-native";

export interface ITextInputProps extends TextInputProps {
    label?: string;
    style?: StyleProp<TextStyle>;
    containerStyle?: StyleProp<ViewStyle>;
}

export const TextInput = (props: ITextInputProps) => {
    const { label, ...ITextInputProps } = props;
    return (
        <RNTextInput
            value={ITextInputProps.value}
            placeholder={ITextInputProps.placeholder}
            style={{ height: 40, margin: 12, borderWidth: 1, padding: 10 }}
            {...ITextInputProps}
        />
    );
};
