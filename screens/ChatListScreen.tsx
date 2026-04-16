import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import Colors from '../constants/colors';
import Fonts from '../constants/fonts';
import Layout from '../constants/layout';
import Header from '../components/Header';
import EmptyState from '../components/EmptyState';
import { Ionicons } from '@expo/vector-icons';
import { chats } from '../constants/mockData';

interface ChatListScreenProps {
    navigation: any;
}

const ChatListScreen: React.FC<ChatListScreenProps> = ({ navigation }) => {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Messages</Text>
            </View>

            {chats.length === 0 ? (
                <EmptyState
                    icon="chatbubbles-outline"
                    title="No messages yet"
                    subtitle="Start a conversation with a vendor to see your messages here"
                />
            ) : (
                <FlatList
                    data={chats}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={styles.chatItem}
                            onPress={() => navigation.navigate('Chat', { vendor: item.vendor })}
                            activeOpacity={0.7}
                        >
                            <View style={styles.avatarContainer}>
                                <Image source={{ uri: item.vendor.avatar }} style={styles.avatar} />
                                {item.vendor.verified && (
                                    <View style={styles.verifiedBadge}>
                                        <Ionicons name="checkmark" size={10} color={Colors.white} />
                                    </View>
                                )}
                            </View>
                            <View style={styles.chatContent}>
                                <View style={styles.chatTopRow}>
                                    <Text style={styles.vendorName}>{item.vendor.name}</Text>
                                    <Text style={styles.time}>{item.lastMessageTime}</Text>
                                </View>
                                <View style={styles.chatBottomRow}>
                                    <Text style={styles.lastMessage} numberOfLines={1}>
                                        {item.lastMessage}
                                    </Text>
                                    {item.unreadCount > 0 && (
                                        <View style={styles.unreadBadge}>
                                            <Text style={styles.unreadText}>{item.unreadCount}</Text>
                                        </View>
                                    )}
                                </View>
                            </View>
                        </TouchableOpacity>
                    )}
                    showsVerticalScrollIndicator={false}
                />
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
        paddingHorizontal: 16,
        paddingTop: 56,
        paddingBottom: 16,
        backgroundColor: Colors.white,
        borderBottomWidth: 1,
        borderBottomColor: Colors.grey100,
    },
    title: {
        fontSize: Fonts.sizes['2xl'],
        fontWeight: Fonts.weights.bold,
        color: Colors.textPrimary,
    },
    chatItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: Colors.grey50,
    },
    avatarContainer: {
        position: 'relative',
    },
    avatar: {
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: Colors.grey200,
    },
    verifiedBadge: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: Colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: Colors.white,
    },
    chatContent: {
        flex: 1,
        marginLeft: 14,
    },
    chatTopRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    vendorName: {
        fontSize: Fonts.sizes.base,
        fontWeight: Fonts.weights.semibold,
        color: Colors.textPrimary,
    },
    time: {
        fontSize: Fonts.sizes.sm,
        color: Colors.textTertiary,
    },
    chatBottomRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    lastMessage: {
        fontSize: Fonts.sizes.md,
        color: Colors.textSecondary,
        flex: 1,
        marginRight: 8,
    },
    unreadBadge: {
        minWidth: 22,
        height: 22,
        borderRadius: 11,
        backgroundColor: Colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 6,
    },
    unreadText: {
        color: Colors.white,
        fontSize: Fonts.sizes.xs,
        fontWeight: Fonts.weights.bold,
    },
});

export default ChatListScreen;
