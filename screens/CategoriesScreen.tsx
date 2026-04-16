import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import Colors from '../constants/colors';
import Header from '../components/Header';
import CategoryCard from '../components/CategoryCard';
import { categories } from '../constants/mockData';

interface CategoriesScreenProps {
    navigation: any;
}

const CategoriesScreen: React.FC<CategoriesScreenProps> = ({ navigation }) => {
    return (
        <View style={styles.container}>
            <Header title="Categories" onBack={() => navigation.goBack()} />
            <FlatList
                data={categories}
                numColumns={2}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <CategoryCard
                        category={item}
                        variant="large"
                        onPress={() => navigation.navigate('CategoryProducts', { category: item })}
                    />
                )}
                columnWrapperStyle={styles.row}
                contentContainerStyle={styles.list}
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
    },
    row: {
        justifyContent: 'space-between',
    },
});

export default CategoriesScreen;
