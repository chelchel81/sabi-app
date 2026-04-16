import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import Colors from '../constants/colors';
import Fonts from '../constants/fonts';
import Layout from '../constants/layout';
import { Category } from '../types';

interface CategoryCardProps {
    category: Category;
    variant?: 'small' | 'large';
    onPress: () => void;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category, variant = 'small', onPress }) => {
    const isLarge = variant === 'large';
    
    return (
        <TouchableOpacity 
            style={[styles.container, isLarge && styles.largeContainer]} 
            onPress={onPress}
            activeOpacity={0.8}
        >
            <View style={[styles.iconContainer, { backgroundColor: Colors.primaryLight }]}>
                {/* Fallback pattern for icon since actual images might be icons */}
                <Image source={{ uri: category.image || 'https://via.placeholder.com/150' }} style={styles.image} />
            </View>
            <Text style={styles.title} numberOfLines={1}>{category.name}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        marginRight: 16,
        width: 80,
    },
    largeContainer: {
        width: '45%',
        marginRight: 0,
        marginBottom: 16,
        backgroundColor: Colors.white,
        padding: 16,
        borderRadius: Layout.radius.lg,
        ...Layout.shadow.sm,
    },
    iconContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    title: {
        fontSize: Fonts.sizes.sm,
        fontWeight: Fonts.weights.medium,
        color: Colors.textPrimary,
        textAlign: 'center',
    },
});

export default CategoryCard;
