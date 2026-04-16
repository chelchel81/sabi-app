import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
    Dimensions,
    Share,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/colors';
import Fonts from '../constants/fonts';
import Layout from '../constants/layout';
import Button from '../components/Button';
import Rating from '../components/Rating';
import { Product } from '../types';
import { formatCurrency } from '../utils/formatCurrency';
import { getDiscountPercent } from '../utils/helpers';
import { useCart } from '../hooks/useCart';

const { width } = Dimensions.get('window');

interface ProductDetailScreenProps {
    navigation: any;
    route: any;
}

const ProductDetailScreen: React.FC<ProductDetailScreenProps> = ({ navigation, route }) => {
    const product: Product = route.params.product;
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const [isWishlisted, setIsWishlisted] = useState(false);
    const { addItem, isInCart } = useCart();

    const images = product.images || [product.image];

    const handleAddToCart = () => {
        addItem(product);
    };

    const handleBuyNow = () => {
        addItem(product);
        navigation.navigate('Cart');
    };

    const handleShare = async () => {
        await Share.share({
            message: `Check out ${product.name} on Sabi - ${formatCurrency(product.price)}`,
        });
    };

    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Image Gallery */}
                <View style={styles.imageContainer}>
                    <ScrollView
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                        onMomentumScrollEnd={(e) => {
                            setActiveImageIndex(Math.round(e.nativeEvent.contentOffset.x / width));
                        }}
                    >
                        {images.map((img, index) => (
                            <Image key={index} source={{ uri: img }} style={styles.image} />
                        ))}
                    </ScrollView>

                    {/* Top Buttons */}
                    <View style={styles.topButtons}>
                        <TouchableOpacity
                            style={styles.circleButton}
                            onPress={() => navigation.goBack()}
                        >
                            <Ionicons name="arrow-back" size={22} color={Colors.textPrimary} />
                        </TouchableOpacity>
                        <View style={styles.topRight}>
                            <TouchableOpacity style={styles.circleButton} onPress={handleShare}>
                                <Ionicons name="share-social-outline" size={22} color={Colors.textPrimary} />
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.circleButton}
                                onPress={() => setIsWishlisted(!isWishlisted)}
                            >
                                <Ionicons
                                    name={isWishlisted ? 'heart' : 'heart-outline'}
                                    size={22}
                                    color={isWishlisted ? Colors.error : Colors.textPrimary}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Discount Badge */}
                    {product.originalPrice && (
                        <View style={styles.discountBadge}>
                            <Text style={styles.discountText}>
                                -{getDiscountPercent(product.originalPrice, product.price)}%
                            </Text>
                        </View>
                    )}

                    {/* Image Indicators */}
                    {images.length > 1 && (
                        <View style={styles.imageIndicators}>
                            {images.map((_, index) => (
                                <View
                                    key={index}
                                    style={[
                                        styles.imageIndicator,
                                        index === activeImageIndex && styles.imageIndicatorActive,
                                    ]}
                                />
                            ))}
                        </View>
                    )}
                </View>

                {/* Product Info */}
                <View style={styles.infoSection}>
                    <Text style={styles.productName}>{product.name}</Text>

                    <View style={styles.priceRow}>
                        <Text style={styles.price}>{formatCurrency(product.price)}</Text>
                        {product.originalPrice && (
                            <Text style={styles.originalPrice}>
                                {formatCurrency(product.originalPrice)}
                            </Text>
                        )}
                    </View>

                    <Rating rating={product.rating} reviewCount={product.reviewCount} size={16} />

                    <View style={styles.metaRow}>
                        <View style={styles.metaItem}>
                            <Ionicons name="location-outline" size={16} color={Colors.grey500} />
                            <Text style={styles.metaText}>{product.location}</Text>
                        </View>
                        <View style={styles.metaItem}>
                            <Ionicons name="time-outline" size={16} color={Colors.grey500} />
                            <Text style={styles.metaText}>{product.timeAgo}</Text>
                        </View>
                    </View>

                    <View style={[styles.stockBadge, !product.inStock && styles.outOfStockBadge]}>
                        <View style={[styles.stockDot, !product.inStock && styles.outOfStockDot]} />
                        <Text style={[styles.stockText, !product.inStock && styles.outOfStockText]}>
                            {product.inStock ? 'In Stock' : 'Out of Stock'}
                        </Text>
                    </View>
                </View>

                {/* Divider */}
                <View style={styles.divider} />

                {/* Vendor */}
                <TouchableOpacity
                    style={styles.vendorSection}
                    onPress={() => navigation.navigate('VendorProfile', { vendor: product.vendor })}
                    activeOpacity={0.7}
                >
                    <Image source={{ uri: product.vendor.avatar }} style={styles.vendorAvatar} />
                    <View style={styles.vendorInfo}>
                        <View style={styles.vendorNameRow}>
                            <Text style={styles.vendorName}>{product.vendor.name}</Text>
                            {product.vendor.verified && (
                                <Ionicons name="checkmark-circle" size={16} color={Colors.primary} />
                            )}
                        </View>
                        <Text style={styles.vendorLocation}>{product.vendor.location}</Text>
                    </View>
                    <TouchableOpacity
                        style={styles.chatButton}
                        onPress={() => navigation.navigate('Chat', { vendor: product.vendor })}
                    >
                        <Ionicons name="chatbubble-outline" size={18} color={Colors.primary} />
                        <Text style={styles.chatButtonText}>Chat</Text>
                    </TouchableOpacity>
                </TouchableOpacity>

                {/* Divider */}
                <View style={styles.divider} />

                {/* Description */}
                <View style={styles.descriptionSection}>
                    <Text style={styles.sectionTitle}>Description</Text>
                    <Text style={styles.description}>{product.description}</Text>
                </View>

                <View style={{ height: 120 }} />
            </ScrollView>

            {/* Bottom Action Bar */}
            <View style={styles.bottomBar}>
                <TouchableOpacity
                    style={styles.messageButton}
                    onPress={() => navigation.navigate('Chat', { vendor: product.vendor })}
                >
                    <Ionicons name="chatbubble-ellipses-outline" size={24} color={Colors.primary} />
                </TouchableOpacity>
                <View style={styles.actionButtons}>
                    <Button
                        title={isInCart(product.id) ? 'In Cart' : 'Add to Cart'}
                        onPress={handleAddToCart}
                        variant="outline"
                        style={styles.addToCartBtn}
                        disabled={!product.inStock || isInCart(product.id)}
                    />
                    <Button
                        title="Buy Now"
                        onPress={handleBuyNow}
                        style={styles.buyNowBtn}
                        disabled={!product.inStock}
                    />
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
    },
    imageContainer: {
        position: 'relative',
    },
    image: {
        width,
        height: width * 0.85,
        backgroundColor: Colors.grey100,
    },
    topButtons: {
        position: 'absolute',
        top: 52,
        left: 16,
        right: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    topRight: {
        flexDirection: 'row',
        gap: 8,
    },
    circleButton: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: 'rgba(255,255,255,0.9)',
        alignItems: 'center',
        justifyContent: 'center',
        ...Layout.shadow.md,
    },
    discountBadge: {
        position: 'absolute',
        bottom: 60,
        left: 16,
        backgroundColor: Colors.error,
        borderRadius: Layout.radius.sm,
        paddingHorizontal: 10,
        paddingVertical: 4,
    },
    discountText: {
        color: Colors.white,
        fontSize: Fonts.sizes.sm,
        fontWeight: Fonts.weights.bold,
    },
    imageIndicators: {
        position: 'absolute',
        bottom: 16,
        flexDirection: 'row',
        justifyContent: 'center',
        width: '100%',
        gap: 6,
    },
    imageIndicator: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: 'rgba(255,255,255,0.5)',
    },
    imageIndicatorActive: {
        width: 24,
        backgroundColor: Colors.white,
    },
    infoSection: {
        padding: 16,
        gap: 10,
    },
    productName: {
        fontSize: Fonts.sizes.xl,
        fontWeight: Fonts.weights.bold,
        color: Colors.textPrimary,
        lineHeight: 28,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    price: {
        fontSize: Fonts.sizes['2xl'],
        fontWeight: Fonts.weights.extrabold,
        color: Colors.primary,
    },
    originalPrice: {
        fontSize: Fonts.sizes.base,
        color: Colors.grey500,
        textDecorationLine: 'line-through',
    },
    metaRow: {
        flexDirection: 'row',
        gap: 20,
    },
    metaItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    metaText: {
        fontSize: Fonts.sizes.md,
        color: Colors.textSecondary,
    },
    stockBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        backgroundColor: Colors.successLight,
        borderRadius: Layout.radius.full,
        paddingHorizontal: 12,
        paddingVertical: 5,
        gap: 6,
    },
    stockDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: Colors.success,
    },
    stockText: {
        fontSize: Fonts.sizes.sm,
        fontWeight: Fonts.weights.semibold,
        color: Colors.success,
    },
    outOfStockBadge: {
        backgroundColor: Colors.errorLight,
    },
    outOfStockDot: {
        backgroundColor: Colors.error,
    },
    outOfStockText: {
        color: Colors.error,
    },
    divider: {
        height: 8,
        backgroundColor: Colors.grey100,
    },
    vendorSection: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
    },
    vendorAvatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: Colors.grey200,
    },
    vendorInfo: {
        flex: 1,
        marginLeft: 12,
    },
    vendorNameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    vendorName: {
        fontSize: Fonts.sizes.base,
        fontWeight: Fonts.weights.bold,
        color: Colors.textPrimary,
    },
    vendorLocation: {
        fontSize: Fonts.sizes.sm,
        color: Colors.textTertiary,
        marginTop: 2,
    },
    chatButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        borderWidth: 1.5,
        borderColor: Colors.primary,
        borderRadius: Layout.radius.full,
        paddingHorizontal: 14,
        paddingVertical: 8,
    },
    chatButtonText: {
        fontSize: Fonts.sizes.md,
        fontWeight: Fonts.weights.semibold,
        color: Colors.primary,
    },
    descriptionSection: {
        padding: 16,
    },
    sectionTitle: {
        fontSize: Fonts.sizes.lg,
        fontWeight: Fonts.weights.bold,
        color: Colors.textPrimary,
        marginBottom: 10,
    },
    description: {
        fontSize: Fonts.sizes.md,
        color: Colors.textSecondary,
        lineHeight: 22,
    },
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        paddingBottom: 34,
        backgroundColor: Colors.white,
        borderTopWidth: 1,
        borderTopColor: Colors.grey100,
        gap: 12,
    },
    messageButton: {
        width: 52,
        height: 52,
        borderRadius: 26,
        borderWidth: 1.5,
        borderColor: Colors.primaryMuted,
        alignItems: 'center',
        justifyContent: 'center',
    },
    actionButtons: {
        flex: 1,
        flexDirection: 'row',
        gap: 10,
    },
    addToCartBtn: {
        flex: 1,
    },
    buyNowBtn: {
        flex: 1,
    },
});

export default ProductDetailScreen;
