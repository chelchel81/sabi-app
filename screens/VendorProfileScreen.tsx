import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/colors';
import Fonts from '../constants/fonts';
import Layout from '../constants/layout';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
import Rating from '../components/Rating';
import Button from '../components/Button';
import { Vendor } from '../types';
import { products } from '../constants/mockData';

interface VendorProfileScreenProps {
    navigation: any;
    route: any;
}

const VendorProfileScreen: React.FC<VendorProfileScreenProps> = ({ navigation, route }) => {
    const vendor: Vendor = route.params.vendor;
    const vendorProducts = products.filter((p) => p.vendor.id === vendor.id);

    return (
        <View style={styles.container}>
            <Header title="Vendor Profile" onBack={() => navigation.goBack()} />

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Vendor Header */}
                <View style={styles.profileHeader}>
                    <Image source={{ uri: vendor.avatar }} style={styles.avatar} />
                    <View style={styles.nameRow}>
                        <Text style={styles.name}>{vendor.name}</Text>
                        {vendor.verified && (
                            <Ionicons name="checkmark-circle" size={20} color={Colors.primary} />
                        )}
                    </View>
                    <View style={styles.locationRow}>
                        <Ionicons name="location-outline" size={16} color={Colors.grey500} />
                        <Text style={styles.locationText}>{vendor.location}</Text>
                    </View>
                    <Rating rating={vendor.rating} size={16} showCount={false} />
                    <Text style={styles.description}>{vendor.description}</Text>

                    <View style={styles.statsRow}>
                        <View style={styles.statItem}>
                            <Text style={styles.statNumber}>{vendor.productsCount}</Text>
                            <Text style={styles.statLabel}>Products</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statNumber}>{vendor.rating}</Text>
                            <Text style={styles.statLabel}>Rating</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statNumber}>{vendor.joinedDate}</Text>
                            <Text style={styles.statLabel}>Joined</Text>
                        </View>
                    </View>

                    <View style={styles.actions}>
                        <Button
                            title="Message"
                            onPress={() => navigation.navigate('Chat', { vendor })}
                            variant="outline"
                            style={{ flex: 1 }}
                            icon={<Ionicons name="chatbubble-outline" size={18} color={Colors.primary} />}
                        />
                        <Button
                            title="Follow"
                            onPress={() => { }}
                            style={{ flex: 1 }}
                            icon={<Ionicons name="add" size={18} color={Colors.white} />}
                        />
                    </View>
                </View>

                {/* Products */}
                <View style={styles.productsSection}>
                    <Text style={styles.sectionTitle}>Products ({vendorProducts.length})</Text>
                    <View style={styles.productGrid}>
                        {vendorProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onPress={() => navigation.navigate('ProductDetail', { product })}
                            />
                        ))}
                    </View>
                </View>

                <View style={{ height: 40 }} />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.backgroundSecondary,
    },
    profileHeader: {
        backgroundColor: Colors.white,
        alignItems: 'center',
        paddingVertical: 24,
        paddingHorizontal: 16,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: Colors.grey200,
        marginBottom: 12,
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 6,
    },
    name: {
        fontSize: Fonts.sizes.xl,
        fontWeight: Fonts.weights.bold,
        color: Colors.textPrimary,
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginBottom: 8,
    },
    locationText: {
        fontSize: Fonts.sizes.md,
        color: Colors.textSecondary,
    },
    description: {
        fontSize: Fonts.sizes.md,
        color: Colors.textSecondary,
        textAlign: 'center',
        lineHeight: 22,
        marginTop: 10,
        paddingHorizontal: 20,
    },
    statsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 20,
        backgroundColor: Colors.grey50,
        borderRadius: Layout.radius.lg,
        paddingVertical: 16,
        paddingHorizontal: 24,
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statNumber: {
        fontSize: Fonts.sizes.lg,
        fontWeight: Fonts.weights.bold,
        color: Colors.textPrimary,
    },
    statLabel: {
        fontSize: Fonts.sizes.sm,
        color: Colors.textTertiary,
        marginTop: 4,
    },
    statDivider: {
        width: 1,
        height: 30,
        backgroundColor: Colors.grey200,
    },
    actions: {
        flexDirection: 'row',
        gap: 12,
        width: '100%',
    },
    productsSection: {
        padding: 16,
    },
    sectionTitle: {
        fontSize: Fonts.sizes.lg,
        fontWeight: Fonts.weights.bold,
        color: Colors.textPrimary,
        marginBottom: 14,
    },
    productGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
});

export default VendorProfileScreen;
