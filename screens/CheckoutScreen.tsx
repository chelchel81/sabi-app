import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/colors';
import Fonts from '../constants/fonts';
import Layout from '../constants/layout';
import Header from '../components/Header';
import Button from '../components/Button';
import Input from '../components/Input';
import { useCart } from '../hooks/useCart';
import { formatCurrency } from '../utils/formatCurrency';

interface CheckoutScreenProps {
    navigation: any;
}

const CheckoutScreen: React.FC<CheckoutScreenProps> = ({ navigation }) => {
    const { items, total, clearCart } = useCart();
    const [address, setAddress] = useState('');
    const [city, setCity] = useState('');
    const [phone, setPhone] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('card');

    const deliveryFee = total > 50000 ? 0 : 2500;
    const grandTotal = total + deliveryFee;

    const paymentMethods = [
        { id: 'card', label: 'Debit Card', icon: 'card-outline' as const },
        { id: 'transfer', label: 'Bank Transfer', icon: 'swap-horizontal-outline' as const },
        { id: 'cod', label: 'Cash on Delivery', icon: 'cash-outline' as const },
    ];

    const handlePlaceOrder = () => {
        Alert.alert(
            'Order Placed!',
            'Your order has been placed successfully. You can track it in the Orders section.',
            [
                {
                    text: 'View Orders',
                    onPress: () => {
                        clearCart();
                        navigation.navigate('Orders');
                    },
                },
            ]
        );
    };

    return (
        <View style={styles.container}>
            <Header title="Checkout" onBack={() => navigation.goBack()} />

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {/* Delivery Address */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Delivery Address</Text>
                    <Input
                        placeholder="Street address"
                        value={address}
                        onChangeText={setAddress}
                        icon="home-outline"
                    />
                    <Input
                        placeholder="City / State"
                        value={city}
                        onChangeText={setCity}
                        icon="location-outline"
                    />
                    <Input
                        placeholder="Phone number"
                        value={phone}
                        onChangeText={setPhone}
                        keyboardType="phone-pad"
                        icon="call-outline"
                    />
                </View>

                {/* Payment Method */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Payment Method</Text>
                    {paymentMethods.map((method) => (
                        <TouchableOpacity
                            key={method.id}
                            style={[
                                styles.paymentOption,
                                paymentMethod === method.id && styles.paymentOptionActive,
                            ]}
                            onPress={() => setPaymentMethod(method.id)}
                        >
                            <View style={styles.paymentLeft}>
                                <Ionicons
                                    name={method.icon}
                                    size={22}
                                    color={paymentMethod === method.id ? Colors.primary : Colors.grey500}
                                />
                                <Text
                                    style={[
                                        styles.paymentLabel,
                                        paymentMethod === method.id && styles.paymentLabelActive,
                                    ]}
                                >
                                    {method.label}
                                </Text>
                            </View>
                            <View
                                style={[
                                    styles.radio,
                                    paymentMethod === method.id && styles.radioActive,
                                ]}
                            >
                                {paymentMethod === method.id && <View style={styles.radioInner} />}
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Order Summary */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Order Summary</Text>
                    <View style={styles.summaryCard}>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Items ({items.length})</Text>
                            <Text style={styles.summaryValue}>{formatCurrency(total)}</Text>
                        </View>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Delivery</Text>
                            <Text style={[styles.summaryValue, deliveryFee === 0 && { color: Colors.success }]}>
                                {deliveryFee === 0 ? 'FREE' : formatCurrency(deliveryFee)}
                            </Text>
                        </View>
                        <View style={[styles.summaryRow, styles.totalRow]}>
                            <Text style={styles.totalLabel}>Total</Text>
                            <Text style={styles.totalValue}>{formatCurrency(grandTotal)}</Text>
                        </View>
                    </View>
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>

            <View style={styles.bottomBar}>
                <Button
                    title={`Pay ${formatCurrency(grandTotal)}`}
                    onPress={handlePlaceOrder}
                    fullWidth
                    size="lg"
                    disabled={!address || !phone}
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
    content: {
        padding: 16,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: Fonts.sizes.lg,
        fontWeight: Fonts.weights.bold,
        color: Colors.textPrimary,
        marginBottom: 14,
    },
    paymentOption: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: Colors.white,
        borderRadius: Layout.radius.lg,
        padding: 16,
        marginBottom: 10,
        borderWidth: 1.5,
        borderColor: Colors.grey200,
    },
    paymentOptionActive: {
        borderColor: Colors.primary,
        backgroundColor: Colors.primaryLight,
    },
    paymentLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    paymentLabel: {
        fontSize: Fonts.sizes.base,
        fontWeight: Fonts.weights.medium,
        color: Colors.textSecondary,
    },
    paymentLabelActive: {
        color: Colors.primary,
        fontWeight: Fonts.weights.semibold,
    },
    radio: {
        width: 22,
        height: 22,
        borderRadius: 11,
        borderWidth: 2,
        borderColor: Colors.grey300,
        alignItems: 'center',
        justifyContent: 'center',
    },
    radioActive: {
        borderColor: Colors.primary,
    },
    radioInner: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: Colors.primary,
    },
    summaryCard: {
        backgroundColor: Colors.white,
        borderRadius: Layout.radius.lg,
        padding: 16,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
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
        padding: 16,
        paddingBottom: 34,
        backgroundColor: Colors.white,
        borderTopWidth: 1,
        borderTopColor: Colors.grey100,
    },
});

export default CheckoutScreen;
