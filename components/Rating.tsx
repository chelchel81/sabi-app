import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/colors';
import Fonts from '../constants/fonts';

interface RatingProps {
    rating: number;
    reviewCount?: number;
    size?: number;
    showCount?: boolean;
}

const Rating: React.FC<RatingProps> = ({ rating, reviewCount, size = 14, showCount = true }) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating - fullStars >= 0.5;

    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            stars.push(<Ionicons key={i} name="star" size={size} color={Colors.accent} />);
        } else if (i === fullStars && hasHalf) {
            stars.push(<Ionicons key={i} name="star-half" size={size} color={Colors.accent} />);
        } else {
            stars.push(<Ionicons key={i} name="star-outline" size={size} color={Colors.grey300} />);
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.stars}>{stars}</View>
            <Text style={[styles.rating, { fontSize: size - 1 }]}>{rating.toFixed(1)}</Text>
            {showCount && reviewCount !== undefined && (
                <Text style={[styles.count, { fontSize: size - 2 }]}>({reviewCount})</Text>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    stars: {
        flexDirection: 'row',
        gap: 1,
    },
    rating: {
        fontWeight: Fonts.weights.semibold,
        color: Colors.textPrimary,
    },
    count: {
        color: Colors.textTertiary,
    },
});

export default Rating;
