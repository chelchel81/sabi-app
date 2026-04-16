import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/colors';
import Fonts from '../constants/fonts';
import Layout from '../constants/layout';
import { Product } from '../types';
import { formatCurrency } from '../utils/formatCurrency';
import { getDiscountPercent } from '../utils/helpers';

interface ProductCardProps {
    product: Product;
    onPress: () => void;
    onWishlist?: () => void;
    isWishlisted?: boolean;
    variant?: 'grid' | 'horizontal';
}

const ProductCard: React.FC<ProductCardProps> = ({
    product,
    onPress,
    onWishlist,
    isWishlisted = false,
    variant = 'grid',
}) => {
    if (variant === 'horizontal') {
        return (
            <TouchableOpacity style={styles.horizontalCard} onPress={onPress} activeOpacity={0.7}>
                <Image source={{ uri: product.image }} style={styles.horizontalImage} />
                <View style={styles.horizontalContent}>
                    <Text style={styles.horizontalName} numberOfLines={2}>{product.name}</Text>
                    <Text style={styles.price}>{formatCurrency(product.price)}</Text>
                    {product.originalPrice && (
                        <Text style={styles.originalPrice}>{formatCurrency(product.originalPrice)}</Text>
                    )}
                    <View style={styles.metaRow}>
                        <Ionicons name="location-outline" size={12} color={Colors.grey500} />
                        <Text style={styles.metaText}>{product.location}</Text>
                        <Text style={styles.dot}>·</Text>
                        <Text style={styles.metaText}>{product.timeAgo}</Text>
                    </View>
                </View>
                {onWishlist && (
                    <TouchableOpacity onPress={onWishlist} style={styles.horizontalWishlist}>
                        <Ionicons
                            name={isWishlisted ? 'heart' : 'heart-outline'}
                            size={20}
                            color={isWishlisted ? Colors.error : Colors.grey400}
                        />
                    </TouchableOpacity>
                )}
            </TouchableOpacity>
        );
    }

    return (
        <TouchableOpacity style={styles.gridCard} onPress={onPress} activeOpacity={0.7}>
            <View style={styles.imageContainer}>
                <Image source={{ uri: product.image }} style={styles.gridImage} />
                {product.originalPrice && (
                    <View style={styles.discountBadge}>
                        <Text style={styles.discountText}>
                            -{getDiscountPercent(product.originalPrice, product.price)}%
                        </Text>
                    </View>
                )}
                {onWishlist && (
                    <TouchableOpacity onPress={onWishlist} style={styles.wishlistButton}>
                        <Ionicons
                            name={isWishlisted ? 'heart' : 'heart-outline'}
                            size={18}
                            color={isWishlisted ? Colors.error : Colors.white}
                        />
                    </TouchableOpacity>
                )}
                {!product.inStock && (
                    <View style={styles.outOfStockOverlay}>
                        <Text style={styles.outOfStockText}>Out of Stock</Text>
                    </View>
                )}
            </View>
            <View style={styles.gridContent}>
                <Text style={styles.gridName} numberOfLines={2}>{product.name}</Text>
                <Text style={styles.price}>{formatCurrency(product.price)}</Text>
                {product.originalPrice && (
                    <Text style={styles.originalPrice}>{formatCurrency(product.originalPrice)}</Text>
                )}
                <View style={styles.metaRow}>
                    <Ionicons name="location-outline" size={11} color={Colors.grey500} />
                    <Text style={styles.metaTextSmall}>{product.location}</Text>
                    <Text style={styles.dot}>·</Text>
                    <Text style={styles.metaTextSmall}>{product.timeAgo}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    // Grid variant
    gridCard: {
        width: (Layout.window.width - 48) / 2,
        backgroundColor: Colors.white,
        borderRadius: Layout.radius.lg,
        overflow: 'hidden',
        ...Layout.shadow.md,
        marginBottom: 16,
    },
    imageContainer: {
        position: 'relative',
    },
    gridImage: {
        width: '100%',
        height: 160,
        backgroundColor: Colors.grey100,
    },
    discountBadge: {
        position: 'absolute',
        top: 8,
        left: 8,
        backgroundColor: Colors.error,
        borderRadius: Layout.radius.sm,
        paddingHorizontal: 8,
        paddingVertical: 3,
    },
    discountText: {
        color: Colors.white,
        fontSize: Fonts.sizes.xs,
        fontWeight: Fonts.weights.bold,
    },
    wishlistButton: {
        position: 'absolute',
        top: 8,
        right: 8,
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: 'rgba(0,0,0,0.3)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    outOfStockOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.5)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    outOfStockText: {
        color: Colors.white,
        fontSize: Fonts.sizes.sm,
        fontWeight: Fonts.weights.bold,
    },
    gridContent: {
        padding: 12,
    },
    gridName: {
        fontSize: Fonts.sizes.md,
        fontWeight: Fonts.weights.medium,
        color: Colors.textPrimary,
        marginBottom: 6,
        lineHeight: 18,
    },
    price: {
        fontSize: Fonts.sizes.base,
        fontWeight: Fonts.weights.bold,
        color: Colors.primary,
    },
    originalPrice: {
        fontSize: Fonts.sizes.sm,
        color: Colors.grey500,
        textDecorationLine: 'line-through',
        marginTop: 2,
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 6,
        gap: 3,
    },
    metaText: {
        fontSize: Fonts.sizes.sm,
        color: Colors.grey500,
    },
    metaTextSmall: {
        fontSize: Fonts.sizes.xs,
        color: Colors.grey500,
    },
    dot: {
        color: Colors.grey400,
        fontSize: Fonts.sizes.xs,
    },

    // Horizontal variant
    horizontalCard: {
        flexDirection: 'row',
        backgroundColor: Colors.white,
        borderRadius: Layout.radius.lg,
        overflow: 'hidden',
        ...Layout.shadow.sm,
        marginBottom: 12,
        padding: 12,
    },
    horizontalImage: {
        width: 100,
        height: 100,
        borderRadius: Layout.radius.md,
        backgroundColor: Colors.grey100,
    },
    horizontalContent: {
        flex: 1,
        marginLeft: 12,
        justifyContent: 'center',
    },
    horizontalName: {
        fontSize: Fonts.sizes.md,
        fontWeight: Fonts.weights.medium,
        color: Colors.textPrimary,
        marginBottom: 4,
    },
    horizontalWishlist: {
        alignSelf: 'flex-start',
        padding: 4,
    },
});

export default ProductCard;
