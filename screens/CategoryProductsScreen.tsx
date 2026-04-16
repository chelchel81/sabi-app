import React from 'react';
import { View, StyleSheet, FlatList, Text } from 'react-native';
import Colors from '../constants/colors';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
import { products } from '../constants/mockData';
import { Category } from '../types';

interface CategoryProductsScreenProps {
    route: {
        params: {
            category: Category;
        };
    };
    navigation: any;
}

const CategoryProductsScreen: React.FC<any> = ({ route, navigation }) => {
    const { category } = route.params;
    
    // Filter products by category name
    const categoryProducts = products.filter(
        (product) => product.category.toLowerCase() === category.name.toLowerCase()
    );

    return (
        <View style={styles.container}>
            <Header 
                title={category.name} 
                onBack={() => navigation.goBack()} 
            />
            <FlatList
                data={categoryProducts}
                numColumns={2}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <ProductCard
                        product={item}
                        onPress={() => navigation.navigate('ProductDetail', { product: item })}
                    />
                )}
                contentContainerStyle={styles.list}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No products found in this category.</Text>
                    </View>
                }
                columnWrapperStyle={styles.row}
                showsVerticalScrollIndicator={false}
            />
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
        paddingBottom: 32,
    },
    row: {
        justifyContent: 'space-between',
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 100,
    },
    emptyText: {
        color: Colors.textSecondary,
        fontSize: 16,
    },
});

export default CategoryProductsScreen;
