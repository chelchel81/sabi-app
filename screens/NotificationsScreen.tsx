import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/colors';
import Fonts from '../constants/fonts';
import Layout from '../constants/layout';
import Header from '../components/Header';
import { notifications } from '../constants/mockData';
import { Notification } from '../types';

interface NotificationsScreenProps {
    navigation: any;
}

const getNotifIcon = (type: string): keyof typeof Ionicons.glyphMap => {
    switch (type) {
        case 'order': return 'cube-outline';
        case 'promo': return 'pricetag-outline';
        default: return 'information-circle-outline';
    }
};

const getNotifColor = (type: string): string => {
    switch (type) {
        case 'order': return Colors.info;
        case 'promo': return Colors.secondary;
        default: return Colors.primary;
    }
};

const NotificationsScreen: React.FC<NotificationsScreenProps> = ({ navigation }) => {
    const renderNotification = ({ item }: { item: Notification }) => {
        const iconColor = getNotifColor(item.type);
        return (
            <TouchableOpacity style={[styles.notifItem, !item.read && styles.notifUnread]}>
                <View style={[styles.notifIcon, { backgroundColor: iconColor + '15' }]}>
                    <Ionicons name={getNotifIcon(item.type)} size={22} color={iconColor} />
                </View>
                <View style={styles.notifContent}>
                    <Text style={styles.notifTitle}>{item.title}</Text>
                    <Text style={styles.notifMessage} numberOfLines={2}>{item.message}</Text>
                    <Text style={styles.notifTime}>{item.time}</Text>
                </View>
                {!item.read && <View style={styles.unreadDot} />}
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <Header title="Notifications" onBack={() => navigation.goBack()} />
            <FlatList
                data={notifications}
                keyExtractor={(item) => item.id}
                renderItem={renderNotification}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
    },
    list: {
        paddingVertical: 8,
    },
    notifItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: Colors.grey50,
    },
    notifUnread: {
        backgroundColor: Colors.primaryLight + '40',
    },
    notifIcon: {
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
    },
    notifContent: {
        flex: 1,
        marginLeft: 14,
    },
    notifTitle: {
        fontSize: Fonts.sizes.base,
        fontWeight: Fonts.weights.semibold,
        color: Colors.textPrimary,
        marginBottom: 4,
    },
    notifMessage: {
        fontSize: Fonts.sizes.md,
        color: Colors.textSecondary,
        lineHeight: 20,
    },
    notifTime: {
        fontSize: Fonts.sizes.sm,
        color: Colors.textTertiary,
        marginTop: 6,
    },
    unreadDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: Colors.primary,
        marginTop: 4,
    },
});

export default NotificationsScreen;
