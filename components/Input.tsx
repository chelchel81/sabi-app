import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/colors';
import Fonts from '../constants/fonts';
import Layout from '../constants/layout';

interface InputProps {
    label?: string;
    placeholder: string;
    value: string;
    onChangeText: (text: string) => void;
    secureTextEntry?: boolean;
    keyboardType?: 'default' | 'email-address' | 'phone-pad' | 'numeric';
    error?: string;
    icon?: keyof typeof Ionicons.glyphMap;
    style?: ViewStyle;
    multiline?: boolean;
    numberOfLines?: number;
    editable?: boolean;
}

const Input: React.FC<InputProps> = ({
    label,
    placeholder,
    value,
    onChangeText,
    secureTextEntry = false,
    keyboardType = 'default',
    error,
    icon,
    style,
    multiline = false,
    numberOfLines = 1,
    editable = true,
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    return (
        <View style={[styles.container, style]}>
            {label && <Text style={styles.label}>{label}</Text>}
            <View
                style={[
                    styles.inputContainer,
                    isFocused && styles.focused,
                    error ? styles.errorBorder : null,
                    !editable && styles.disabledContainer,
                ]}
            >
                {icon && (
                    <Ionicons
                        name={icon}
                        size={20}
                        color={isFocused ? Colors.primary : Colors.grey400}
                        style={styles.icon}
                    />
                )}
                <TextInput
                    style={[styles.input, multiline && styles.multiline]}
                    placeholder={placeholder}
                    placeholderTextColor={Colors.grey400}
                    value={value}
                    onChangeText={onChangeText}
                    secureTextEntry={secureTextEntry && !showPassword}
                    keyboardType={keyboardType}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    multiline={multiline}
                    numberOfLines={numberOfLines}
                    editable={editable}
                />
                {secureTextEntry && (
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                        <Ionicons
                            name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                            size={20}
                            color={Colors.grey400}
                        />
                    </TouchableOpacity>
                )}
            </View>
            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    label: {
        fontSize: Fonts.sizes.md,
        fontWeight: Fonts.weights.medium,
        color: Colors.textPrimary,
        marginBottom: 8,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1.5,
        borderColor: Colors.grey200,
        borderRadius: Layout.radius.lg,
        paddingHorizontal: 16,
        backgroundColor: Colors.grey50,
        minHeight: 52,
    },
    focused: {
        borderColor: Colors.primary,
        backgroundColor: Colors.white,
    },
    errorBorder: {
        borderColor: Colors.error,
    },
    disabledContainer: {
        backgroundColor: Colors.grey100,
        opacity: 0.7,
    },
    icon: {
        marginRight: 12,
    },
    input: {
        flex: 1,
        fontSize: Fonts.sizes.base,
        color: Colors.textPrimary,
        paddingVertical: 14,
    },
    multiline: {
        textAlignVertical: 'top',
        minHeight: 100,
    },
    errorText: {
        fontSize: Fonts.sizes.sm,
        color: Colors.error,
        marginTop: 4,
    },
});

export default Input;
