import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/colors';
import Fonts from '../constants/fonts';

interface HeaderProps {
    title: string;
    onBack?: () => void;
    rightIcon?: keyof typeof Ionicons.glyphMap;
    onRightPress?: () => void;
    rightComponent?: React.ReactNode;
    transparent?: boolean;
}

const Header: React.FC<HeaderProps> = ({
    title,
    onBack,
    rightIcon,
    onRightPress,
    rightComponent,
    transparent = false,
}) => {
    return (
        <View style={[styles.container, transparent && styles.transparent]}>
            {onBack ? (
                <TouchableOpacity onPress={onBack} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
            ) : (
                <View style={styles.placeholder} />
            )}
            <Text style={styles.title} numberOfLines={1}>{title}</Text>
            {rightComponent ? (
                rightComponent
            ) : rightIcon ? (
                <TouchableOpacity onPress={onRightPress} style={styles.rightButton}>
                    <Ionicons name={rightIcon} size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
            ) : (
                <View style={styles.placeholder} />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: Colors.white,
        borderBottomWidth: 1,
        borderBottomColor: Colors.grey100,
    },
    transparent: {
        backgroundColor: 'transparent',
        borderBottomWidth: 0,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.grey100,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        flex: 1,
        fontSize: Fonts.sizes.lg,
        fontWeight: Fonts.weights.bold,
        color: Colors.textPrimary,
        textAlign: 'center',
        marginHorizontal: 12,
    },
    rightButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.grey100,
        alignItems: 'center',
        justifyContent: 'center',
    },
    placeholder: {
        width: 40,
    },
});

export default Header;
