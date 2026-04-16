import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import Colors from '../constants/colors';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
import EmptyState from '../components/EmptyState';
import { products } from '../constants/mockData';

interface WishlistScreenProps {
    navigation: any;
}

const WishlistScreen: React.FC<WishlistScreenProps> = ({ navigation }) => {
    // Mock: show first 4 products as wishlisted
    const wishlistProducts = products.slice(0, 4);

    return (
        <View style={styles.container}>
            <Header title="My Wishlist" onBack={() => navigation.goBack()} />

            {wishlistProducts.length === 0 ? (
                <EmptyState
                    icon="heart-outline"
                    title="Wishlist is empty"
                    subtitle="Products you save will appear here"
                    actionLabel="Browse Products"
                    onAction={() => navigation.navigate('Home')}
                />
            ) : (
                <FlatList
                    data={wishlistProducts}
                    numColumns={2}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <ProductCard
                            product={item}
                            onPress={() => navigation.navigate('ProductDetail', { product: item })}
                            onWishlist={() => { }}
                            isWishlisted={true}
                        />
                    )}
                    columnWrapperStyle={styles.row}
                    contentContainerStyle={styles.list}
                    showsVerticalScrollIndicator={false}
                />
            )}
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
    },
    row: {
        justifyContent: 'space-between',
    },
});

export default WishlistScreen;
