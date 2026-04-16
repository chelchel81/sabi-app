import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import Colors from '../constants/colors';
import Fonts from '../constants/fonts';
import Layout from '../constants/layout';
import Header from '../components/Header';
import CartItemComponent from '../components/CartItem';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import { useCart } from '../hooks/useCart';
import { formatCurrency } from '../utils/formatCurrency';

interface CartScreenProps {
    navigation: any;
}

const CartScreen: React.FC<CartScreenProps> = ({ navigation }) => {
    const { items, total, updateQuantity, removeItem, itemCount } = useCart();

    const deliveryFee = total > 50000 ? 0 : 2500;
    const grandTotal = total + deliveryFee;

    if (items.length === 0) {
        return (
            <View style={styles.container}>
                <Header title="My Cart" onBack={() => navigation.goBack()} />
                <EmptyState
                    icon="cart-outline"
                    title="Your cart is empty"
                    subtitle="Start shopping and add items to your cart"
                    actionLabel="Browse Products"
                    onAction={() => navigation.navigate('Home')}
                />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Header title={`My Cart (${itemCount})`} onBack={() => navigation.goBack()} />

            <FlatList
                data={items}
                keyExtractor={(item) => item.product.id}
                renderItem={({ item }) => (
                    <CartItemComponent
                        item={item}
                        onUpdateQuantity={(qty) => updateQuantity(item.product.id, qty)}
                        onRemove={() => removeItem(item.product.id)}
                    />
                )}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
                ListFooterComponent={
                    <View style={styles.summary}>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Subtotal</Text>
                            <Text style={styles.summaryValue}>{formatCurrency(total)}</Text>
                        </View>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Delivery Fee</Text>
                            <Text style={[styles.summaryValue, deliveryFee === 0 && styles.freeText]}>
                                {deliveryFee === 0 ? 'FREE' : formatCurrency(deliveryFee)}
                            </Text>
                        </View>
                        {deliveryFee === 0 && (
                            <Text style={styles.freeDeliveryNote}>Free delivery on orders above ₦50,000</Text>
                        )}
                        <View style={[styles.summaryRow, styles.totalRow]}>
                            <Text style={styles.totalLabel}>Total</Text>
                            <Text style={styles.totalValue}>{formatCurrency(grandTotal)}</Text>
                        </View>
                    </View>
                }
            />

            <View style={styles.bottomBar}>
                <View style={styles.bottomTotal}>
                    <Text style={styles.bottomTotalLabel}>Total</Text>
                    <Text style={styles.bottomTotalValue}>{formatCurrency(grandTotal)}</Text>
                </View>
                <Button
                    title="Proceed to Checkout"
                    onPress={() => navigation.navigate('Checkout')}
                    style={styles.checkoutButton}
                    size="lg"
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.backgroundSecondary,
    },
    list: {
        padding: 16,
        paddingBottom: 200,
    },
    summary: {
        backgroundColor: Colors.white,
        borderRadius: Layout.radius.lg,
        padding: 16,
        marginTop: 8,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
    },
    summaryLabel: {
        fontSize: Fonts.sizes.md,
        color: Colors.textSecondary,
    },
    summaryValue: {
        fontSize: Fonts.sizes.md,
        fontWeight: Fonts.weights.semibold,
        color: Colors.textPrimary,
    },
    freeText: {
        color: Colors.success,
    },
    freeDeliveryNote: {
        fontSize: Fonts.sizes.sm,
        color: Colors.success,
        textAlign: 'right',
        marginBottom: 4,
    },
    totalRow: {
        borderTopWidth: 1,
        borderTopColor: Colors.grey100,
        marginTop: 8,
        paddingTop: 14,
    },
    totalLabel: {
        fontSize: Fonts.sizes.lg,
        fontWeight: Fonts.weights.bold,
        color: Colors.textPrimary,
    },
    totalValue: {
        fontSize: Fonts.sizes.xl,
        fontWeight: Fonts.weights.extrabold,
        color: Colors.primary,
    },
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: Colors.white,
        padding: 16,
        paddingBottom: 34,
        borderTopWidth: 1,
        borderTopColor: Colors.grey100,
    },
    bottomTotal: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    bottomTotalLabel: {
        fontSize: Fonts.sizes.md,
        color: Colors.textSecondary,
    },
    bottomTotalValue: {
        fontSize: Fonts.sizes.lg,
        fontWeight: Fonts.weights.extrabold,
        color: Colors.textPrimary,
    },
    checkoutButton: {
        width: '100%',
    },
});

export default CartScreen;
