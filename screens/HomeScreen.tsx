import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
    FlatList,
    RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/colors';
import Fonts from '../constants/fonts';
import Layout from '../constants/layout';
import SearchBar from '../components/SearchBar';
import BannerCarousel from '../components/BannerCarousel';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';
import Badge from '../components/Badge';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import { products, categories, banners } from '../constants/mockData';

interface HomeScreenProps {
    navigation: any;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
    const { user } = useAuth();
    const { itemCount } = useCart();
    const [refreshing, setRefreshing] = useState(false);
    const [wishlist, setWishlist] = useState<string[]>([]);

    const onRefresh = async () => {
        setRefreshing(true);
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setRefreshing(false);
    };

    const toggleWishlist = (productId: string) => {
        setWishlist((prev) =>
            prev.includes(productId)
                ? prev.filter((id) => id !== productId)
                : [...prev, productId]
        );
    };

    const trendingProducts = products.filter((p) => p.rating >= 4.5);
    const recentProducts = [...products].reverse();

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <Image
                        source={{ uri: user?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200' }}
                        style={styles.avatar}
                    />
                    <View>
                        <Text style={styles.greeting}>Hello, {user?.name?.split(' ')[0] || 'there'}!</Text>
                        <View style={styles.locationRow}>
                            <Ionicons name="location" size={14} color={Colors.primary} />
                            <Text style={styles.location}>{user?.location || 'Lagos, Nigeria'}</Text>
                        </View>
                    </View>
                </View>
                <View style={styles.headerRight}>
                    <TouchableOpacity
                        style={styles.iconButton}
                        onPress={() => navigation.navigate('Notifications')}
                    >
                        <Ionicons name="notifications-outline" size={22} color={Colors.textPrimary} />
                        <Badge count={3} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.iconButton}
                        onPress={() => navigation.navigate('Cart')}
                    >
                        <Ionicons name="cart-outline" size={22} color={Colors.textPrimary} />
                        <Badge count={itemCount} />
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.primary} />
                }
            >
                {/* Search Bar */}
                <View style={styles.searchContainer}>
                    <SearchBar
                        value=""
                        onChangeText={() => { }}
                        onPress={() => navigation.navigate('Search')}
                    />
                </View>

                {/* Banner */}
                <BannerCarousel banners={banners} />

                {/* Categories */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Categories</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Categories')}>
                            <Text style={styles.seeAll}>See All</Text>
                        </TouchableOpacity>
                    </View>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.categoriesList}
                    >
                        {categories.map((cat) => (
                            <CategoryCard
                                key={cat.id}
                                category={cat}
                                onPress={() =>
                                    navigation.navigate('CategoryProducts', { category: cat })
                                }
                            />
                        ))}
                    </ScrollView>
                </View>

                {/* Trending Products */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Trending Now</Text>
                        <TouchableOpacity>
                            <Text style={styles.seeAll}>See All</Text>
                        </TouchableOpacity>
                    </View>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.horizontalProducts}
                    >
                        {trendingProducts.map((product) => (
                            <View key={product.id} style={{ marginRight: 12 }}>
                                <ProductCard
                                    product={product}
                                    onPress={() =>
                                        navigation.navigate('ProductDetail', { product })
                                    }
                                    onWishlist={() => toggleWishlist(product.id)}
                                    isWishlisted={wishlist.includes(product.id)}
                                />
                            </View>
                        ))}
                    </ScrollView>
                </View>

                {/* Recent Products */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Recently Added</Text>
                        <TouchableOpacity>
                            <Text style={styles.seeAll}>See All</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.productGrid}>
                        {recentProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onPress={() =>
                                    navigation.navigate('ProductDetail', { product })
                                }
                                onWishlist={() => toggleWishlist(product.id)}
                                isWishlisted={wishlist.includes(product.id)}
                            />
                        ))}
                    </View>
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.backgroundSecondary,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingTop: 56,
        paddingBottom: 12,
        backgroundColor: Colors.white,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: Colors.grey200,
    },
    greeting: {
        fontSize: Fonts.sizes.lg,
        fontWeight: Fonts.weights.bold,
        color: Colors.textPrimary,
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginTop: 2,
    },
    location: {
        fontSize: Fonts.sizes.sm,
        color: Colors.textSecondary,
    },
    headerRight: {
        flexDirection: 'row',
        gap: 8,
    },
    iconButton: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: Colors.grey100,
        alignItems: 'center',
        justifyContent: 'center',
    },
    searchContainer: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: Colors.white,
    },
    section: {
        marginTop: 20,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        marginBottom: 14,
    },
    sectionTitle: {
        fontSize: Fonts.sizes.lg,
        fontWeight: Fonts.weights.bold,
        color: Colors.textPrimary,
    },
    seeAll: {
        fontSize: Fonts.sizes.md,
        fontWeight: Fonts.weights.semibold,
        color: Colors.primary,
    },
    categoriesList: {
        paddingHorizontal: 16,
    },
    horizontalProducts: {
        paddingHorizontal: 16,
    },
    productGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
    },
});

export default HomeScreen;
