import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import Colors from '../constants/colors';
import Header from '../components/Header';
import OrderCard from '../components/OrderCard';
import EmptyState from '../components/EmptyState';
import { orders } from '../constants/mockData';

interface OrdersScreenProps {
    navigation: any;
}

const OrdersScreen: React.FC<OrdersScreenProps> = ({ navigation }) => {
    return (
        <View style={styles.container}>
            <Header title="My Orders" onBack={() => navigation.goBack()} />

            {orders.length === 0 ? (
                <EmptyState
                    icon="receipt-outline"
                    title="No orders yet"
                    subtitle="Your orders will appear here once you make a purchase"
                    actionLabel="Start Shopping"
                    onAction={() => navigation.navigate('Home')}
                />
            ) : (
                <FlatList
                    data={orders}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <OrderCard
                            order={item}
                            onPress={() => navigation.navigate('OrderDetail', { order: item })}
                        />
                    )}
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
});

export default OrdersScreen;
