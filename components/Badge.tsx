import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Colors from '../constants/colors';
import Fonts from '../constants/fonts';

interface BadgeProps {
    count: number;
    size?: 'sm' | 'md';
}

const Badge: React.FC<BadgeProps> = ({ count, size = 'sm' }) => {
    if (count <= 0) return null;

    return (
        <View style={[styles.badge, size === 'md' && styles.badgeMd]}>
            <Text style={[styles.text, size === 'md' && styles.textMd]}>
                {count > 99 ? '99+' : count}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    badge: {
        position: 'absolute',
        top: -4,
        right: -4,
        backgroundColor: Colors.error,
        borderRadius: 10,
        minWidth: 18,
        height: 18,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 4,
        borderWidth: 2,
        borderColor: Colors.white,
    },
    badgeMd: {
        minWidth: 22,
        height: 22,
        top: -6,
        right: -6,
    },
    text: {
        color: Colors.white,
        fontSize: Fonts.sizes.xs,
        fontWeight: Fonts.weights.bold,
    },
    textMd: {
        fontSize: Fonts.sizes.sm,
    },
});

export default Badge;
