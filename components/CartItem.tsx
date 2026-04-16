import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/colors';
import Fonts from '../constants/fonts';
import Layout from '../constants/layout';
import { CartItem as CartItemType } from '../types';
import { formatCurrency } from '../utils/formatCurrency';

interface CartItemProps {
    item: CartItemType;
    onUpdateQuantity: (quantity: number) => void;
    onRemove: () => void;
}

const CartItemComponent: React.FC<CartItemProps> = ({ item, onUpdateQuantity, onRemove }) => {
    return (
        <View style={styles.container}>
            <Image source={{ uri: item.product.image }} style={styles.image} />
            <View style={styles.content}>
                <View style={styles.topRow}>
                    <Text style={styles.name} numberOfLines={2}>{item.product.name}</Text>
                    <TouchableOpacity onPress={onRemove} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                        <Ionicons name="trash-outline" size={18} color={Colors.error} />
                    </TouchableOpacity>
                </View>
                <Text style={styles.vendor}>{item.product.vendor.name}</Text>
                <View style={styles.bottomRow}>
                    <Text style={styles.price}>{formatCurrency(item.product.price * item.quantity)}</Text>
                    <View style={styles.quantityContainer}>
                        <TouchableOpacity
                            style={styles.quantityButton}
                            onPress={() => onUpdateQuantity(item.quantity - 1)}
                        >
                            <Ionicons name="remove" size={16} color={Colors.primary} />
                        </TouchableOpacity>
                        <Text style={styles.quantity}>{item.quantity}</Text>
                        <TouchableOpacity
                            style={[styles.quantityButton, styles.quantityButtonActive]}
                            onPress={() => onUpdateQuantity(item.quantity + 1)}
                        >
                            <Ionicons name="add" size={16} color={Colors.white} />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: Colors.white,
        borderRadius: Layout.radius.lg,
        padding: 12,
        marginBottom: 12,
        ...Layout.shadow.sm,
    },
    image: {
        width: 90,
        height: 90,
        borderRadius: Layout.radius.md,
        backgroundColor: Colors.grey100,
    },
    content: {
        flex: 1,
        marginLeft: 12,
        justifyContent: 'space-between',
    },
    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    name: {
        fontSize: Fonts.sizes.md,
        fontWeight: Fonts.weights.medium,
        color: Colors.textPrimary,
        flex: 1,
        marginRight: 8,
    },
    vendor: {
        fontSize: Fonts.sizes.sm,
        color: Colors.textTertiary,
        marginTop: 2,
    },
    bottomRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 8,
    },
    price: {
        fontSize: Fonts.sizes.base,
        fontWeight: Fonts.weights.bold,
        color: Colors.primary,
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    quantityButton: {
        width: 28,
        height: 28,
        borderRadius: 14,
        borderWidth: 1.5,
        borderColor: Colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    quantityButtonActive: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    quantity: {
        fontSize: Fonts.sizes.base,
        fontWeight: Fonts.weights.semibold,
        color: Colors.textPrimary,
        minWidth: 20,
        textAlign: 'center',
    },
});

export default CartItemComponent;
