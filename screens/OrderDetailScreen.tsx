import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/colors';
import Fonts from '../constants/fonts';
import Layout from '../constants/layout';
import Header from '../components/Header';
import { Order } from '../types';
import { formatCurrency } from '../utils/formatCurrency';
import { getStatusColor, getStatusLabel } from '../utils/helpers';

interface OrderDetailScreenProps {
    navigation: any;
    route: any;
}

const OrderDetailScreen: React.FC<OrderDetailScreenProps> = ({ navigation, route }) => {
    const order: Order = route.params.order;
    const statusColor = getStatusColor(order.status);

    const steps = ['pending', 'confirmed', 'shipped', 'delivered'];
    const currentStep = steps.indexOf(order.status);

    return (
        <View style={styles.container}>
            <Header title={order.id} onBack={() => navigation.goBack()} />

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {/* Status */}
                <View style={styles.statusCard}>
                    <View style={[styles.statusBadge, { backgroundColor: statusColor + '20' }]}>
                        <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
                        <Text style={[styles.statusText, { color: statusColor }]}>
                            {getStatusLabel(order.status)}
                        </Text>
                    </View>
                    {order.trackingNumber && (
                        <Text style={styles.tracking}>Tracking: {order.trackingNumber}</Text>
                    )}

                    {/* Progress Steps */}
                    {order.status !== 'cancelled' && (
                        <View style={styles.progressContainer}>
                            {steps.map((step, index) => (
                                <View key={step} style={styles.progressStep}>
                                    <View
                                        style={[
                                            styles.progressDot,
                                            index <= currentStep && { backgroundColor: Colors.primary },
                                        ]}
                                    >
                                        {index <= currentStep && (
                                            <Ionicons name="checkmark" size={12} color={Colors.white} />
                                        )}
                                    </View>
                                    <Text
                                        style={[
                                            styles.progressLabel,
                                            index <= currentStep && { color: Colors.primary },
                                        ]}
                                    >
                                        {getStatusLabel(step)}
                                    </Text>
                                    {index < steps.length - 1 && (
                                        <View
                                            style={[
                                                styles.progressLine,
                                                index < currentStep && { backgroundColor: Colors.primary },
                                            ]}
                                        />
                                    )}
                                </View>
                            ))}
                        </View>
                    )}
                </View>

                {/* Items */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Items</Text>
                    {order.items.map((item, index) => (
                        <View key={index} style={styles.itemRow}>
                            <Image source={{ uri: item.product.image }} style={styles.itemImage} />
                            <View style={styles.itemInfo}>
                                <Text style={styles.itemName} numberOfLines={1}>{item.product.name}</Text>
                                <Text style={styles.itemVendor}>{item.product.vendor.name}</Text>
                                <View style={styles.itemBottom}>
                                    <Text style={styles.itemPrice}>{formatCurrency(item.product.price)}</Text>
                                    <Text style={styles.itemQty}>x{item.quantity}</Text>
                                </View>
                            </View>
                        </View>
                    ))}
                </View>

                {/* Summary */}
                <View style={styles.summaryCard}>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Subtotal</Text>
                        <Text style={styles.summaryValue}>{formatCurrency(order.total)}</Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Delivery</Text>
                        <Text style={[styles.summaryValue, { color: Colors.success }]}>FREE</Text>
                    </View>
                    <View style={[styles.summaryRow, styles.totalRow]}>
                        <Text style={styles.totalLabel}>Total</Text>
                        <Text style={styles.totalValue}>{formatCurrency(order.total)}</Text>
                    </View>
                </View>
            </ScrollView>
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
    statusCard: {
        backgroundColor: Colors.white,
        borderRadius: Layout.radius.lg,
        padding: 16,
        marginBottom: 16,
        alignItems: 'center',
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: Layout.radius.full,
        gap: 6,
        marginBottom: 8,
    },
    statusDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    statusText: {
        fontSize: Fonts.sizes.base,
        fontWeight: Fonts.weights.bold,
    },
    tracking: {
        fontSize: Fonts.sizes.sm,
        color: Colors.textTertiary,
        marginBottom: 20,
    },
    progressContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        width: '100%',
        justifyContent: 'space-between',
        paddingHorizontal: 8,
    },
    progressStep: {
        alignItems: 'center',
        flex: 1,
        position: 'relative',
    },
    progressDot: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: Colors.grey300,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 6,
        zIndex: 1,
    },
    progressLabel: {
        fontSize: Fonts.sizes.xs,
        color: Colors.textTertiary,
        fontWeight: Fonts.weights.medium,
    },
    progressLine: {
        position: 'absolute',
        top: 11,
        left: '60%',
        right: '-40%',
        height: 2,
        backgroundColor: Colors.grey200,
    },
    section: {
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: Fonts.sizes.lg,
        fontWeight: Fonts.weights.bold,
        color: Colors.textPrimary,
        marginBottom: 12,
    },
    itemRow: {
        flexDirection: 'row',
        backgroundColor: Colors.white,
        borderRadius: Layout.radius.lg,
        padding: 12,
        marginBottom: 8,
    },
    itemImage: {
        width: 64,
        height: 64,
        borderRadius: Layout.radius.md,
        backgroundColor: Colors.grey100,
    },
    itemInfo: {
        flex: 1,
        marginLeft: 12,
        justifyContent: 'space-between',
    },
    itemName: {
        fontSize: Fonts.sizes.md,
        fontWeight: Fonts.weights.medium,
        color: Colors.textPrimary,
    },
    itemVendor: {
        fontSize: Fonts.sizes.sm,
        color: Colors.textTertiary,
    },
    itemBottom: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    itemPrice: {
        fontSize: Fonts.sizes.md,
        fontWeight: Fonts.weights.bold,
        color: Colors.primary,
    },
    itemQty: {
        fontSize: Fonts.sizes.md,
        color: Colors.textTertiary,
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
});

export default OrderDetailScreen;
