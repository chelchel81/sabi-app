import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    FlatList,
    ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/colors';
import Fonts from '../constants/fonts';
import Layout from '../constants/layout';
import SearchBar from '../components/SearchBar';
import ProductCard from '../components/ProductCard';
import { products } from '../constants/mockData';

interface SearchScreenProps {
    navigation: any;
}

const recentSearches = ['Ankara', 'iPhone 15', 'Face wash', 'Shoes', 'Watch'];
const popularSearches = ['Fashion', 'Electronics', 'Sneakers', 'Bags', 'Beauty'];

const SearchScreen: React.FC<SearchScreenProps> = ({ navigation }) => {
    const [query, setQuery] = useState('');
    const [searchResults, setSearchResults] = useState<typeof products>([]);
    const [hasSearched, setHasSearched] = useState(false);

    const handleSearch = (text: string) => {
        setQuery(text);
        if (text.length > 0) {
            const filtered = products.filter(
                (p) =>
                    p.name.toLowerCase().includes(text.toLowerCase()) ||
                    p.category.toLowerCase().includes(text.toLowerCase())
            );
            setSearchResults(filtered);
            setHasSearched(true);
        } else {
            setSearchResults([]);
            setHasSearched(false);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <View style={styles.searchWrapper}>
                    <SearchBar
                        value={query}
                        onChangeText={handleSearch}
                        placeholder="Search products..."
                        onFilter={() => { }}
                    />
                </View>
            </View>

            {!hasSearched ? (
                <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Recent Searches</Text>
                        <View style={styles.tagContainer}>
                            {recentSearches.map((term) => (
                                <TouchableOpacity
                                    key={term}
                                    style={styles.tag}
                                    onPress={() => handleSearch(term)}
                                >
                                    <Ionicons name="time-outline" size={14} color={Colors.grey500} />
                                    <Text style={styles.tagText}>{term}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Popular Searches</Text>
                        <View style={styles.tagContainer}>
                            {popularSearches.map((term) => (
                                <TouchableOpacity
                                    key={term}
                                    style={[styles.tag, styles.popularTag]}
                                    onPress={() => handleSearch(term)}
                                >
                                    <Ionicons name="trending-up" size={14} color={Colors.primary} />
                                    <Text style={[styles.tagText, styles.popularTagText]}>{term}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                </ScrollView>
            ) : searchResults.length > 0 ? (
                <FlatList
                    data={searchResults}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <View style={styles.resultItem}>
                            <ProductCard
                                product={item}
                                variant="horizontal"
                                onPress={() => navigation.navigate('ProductDetail', { product: item })}
                            />
                        </View>
                    )}
                    contentContainerStyle={styles.resultsList}
                    showsVerticalScrollIndicator={false}
                />
            ) : (
                <View style={styles.noResults}>
                    <Ionicons name="search-outline" size={64} color={Colors.grey300} />
                    <Text style={styles.noResultsTitle}>No results found</Text>
                    <Text style={styles.noResultsText}>Try a different search term</Text>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingTop: 56,
        paddingBottom: 12,
        gap: 12,
        backgroundColor: Colors.white,
        borderBottomWidth: 1,
        borderBottomColor: Colors.grey100,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.grey100,
        alignItems: 'center',
        justifyContent: 'center',
    },
    searchWrapper: {
        flex: 1,
    },
    content: {
        flex: 1,
        paddingHorizontal: 16,
        paddingTop: 20,
    },
    section: {
        marginBottom: 28,
    },
    sectionTitle: {
        fontSize: Fonts.sizes.base,
        fontWeight: Fonts.weights.bold,
        color: Colors.textPrimary,
        marginBottom: 14,
    },
    tagContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    tag: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: Colors.grey100,
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: Layout.radius.full,
    },
    tagText: {
        fontSize: Fonts.sizes.md,
        color: Colors.textSecondary,
    },
    popularTag: {
        backgroundColor: Colors.primaryLight,
    },
    popularTagText: {
        color: Colors.primary,
        fontWeight: Fonts.weights.medium,
    },
    resultsList: {
        padding: 16,
    },
    resultItem: {
        marginBottom: 0,
    },
    noResults: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    noResultsTitle: {
        fontSize: Fonts.sizes.lg,
        fontWeight: Fonts.weights.bold,
        color: Colors.textPrimary,
    },
    noResultsText: {
        fontSize: Fonts.sizes.md,
        color: Colors.textTertiary,
    },
});

export default SearchScreen;
