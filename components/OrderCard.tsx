import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/colors';
import Fonts from '../constants/fonts';
import Layout from '../constants/layout';
import { Order } from '../types';
import { formatCurrency } from '../utils/formatCurrency';
import { getStatusColor, getStatusLabel } from '../utils/helpers';

interface OrderCardProps {
    order: Order;
    onPress: () => void;
}

const OrderCard: React.FC<OrderCardProps> = ({ order, onPress }) => {
    const statusColor = getStatusColor(order.status);

    return (
        <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.orderId}>{order.id}</Text>
                    <Text style={styles.date}>{order.date}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: statusColor + '20' }]}>
                    <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
                    <Text style={[styles.statusText, { color: statusColor }]}>
                        {getStatusLabel(order.status)}
                    </Text>
                </View>
            </View>

            <View style={styles.itemsRow}>
                {order.items.slice(0, 3).map((item, index) => (
                    <Image
                        key={index}
                        source={{ uri: item.product.image }}
                        style={[styles.itemImage, index > 0 && { marginLeft: -10 }]}
                    />
                ))}
                {order.items.length > 3 && (
                    <View style={[styles.itemImage, styles.moreItems, { marginLeft: -10 }]}>
                        <Text style={styles.moreItemsText}>+{order.items.length - 3}</Text>
                    </View>
                )}
                <View style={styles.itemInfo}>
                    <Text style={styles.itemCount}>{order.items.length} item(s)</Text>
                </View>
            </View>

            <View style={styles.footer}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalPrice}>{formatCurrency(order.total)}</Text>
                <Ionicons name="chevron-forward" size={18} color={Colors.grey400} />
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.white,
        borderRadius: Layout.radius.lg,
        padding: 16,
        marginBottom: 12,
        ...Layout.shadow.sm,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 14,
    },
    orderId: {
        fontSize: Fonts.sizes.base,
        fontWeight: Fonts.weights.bold,
        color: Colors.textPrimary,
    },
    date: {
        fontSize: Fonts.sizes.sm,
        color: Colors.textTertiary,
        marginTop: 2,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: Layout.radius.full,
        gap: 6,
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
    },
    statusText: {
        fontSize: Fonts.sizes.sm,
        fontWeight: Fonts.weights.semibold,
    },
    itemsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingBottom: 14,
        borderBottomWidth: 1,
        borderBottomColor: Colors.grey100,
    },
    itemImage: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: Colors.grey100,
        borderWidth: 2,
        borderColor: Colors.white,
    },
    moreItems: {
        backgroundColor: Colors.grey200,
        alignItems: 'center',
        justifyContent: 'center',
    },
    moreItemsText: {
        fontSize: Fonts.sizes.xs,
        fontWeight: Fonts.weights.bold,
        color: Colors.textSecondary,
    },
    itemInfo: {
        marginLeft: 10,
    },
    itemCount: {
        fontSize: Fonts.sizes.sm,
        color: Colors.textSecondary,
    },
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 14,
    },
    totalLabel: {
        fontSize: Fonts.sizes.md,
        color: Colors.textTertiary,
        marginRight: 8,
    },
    totalPrice: {
        fontSize: Fonts.sizes.lg,
        fontWeight: Fonts.weights.bold,
        color: Colors.textPrimary,
        flex: 1,
    },
});

export default OrderCard;
