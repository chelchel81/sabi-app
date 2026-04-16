import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/colors';
import Fonts from '../constants/fonts';
import Layout from '../constants/layout';
import { Vendor, Message } from '../types';

interface ChatScreenProps {
    navigation: any;
    route: any;
}

const mockMessages: Message[] = [
    { id: '1', text: 'Hello! I saw your product and I am interested.', senderId: 'user1', timestamp: '10:30 AM', read: true },
    { id: '2', text: 'Hi there! Which product are you interested in?', senderId: 'vendor', timestamp: '10:31 AM', read: true },
    { id: '3', text: 'The Ankara Top - Modern Design. Is it available in size M?', senderId: 'user1', timestamp: '10:32 AM', read: true },
    { id: '4', text: 'Yes, we have that in stock! Would you like size M or L?', senderId: 'vendor', timestamp: '10:33 AM', read: false },
];

const ChatScreen: React.FC<ChatScreenProps> = ({ navigation, route }) => {
    const vendor: Vendor = route.params.vendor;
    const [messages, setMessages] = useState<Message[]>(mockMessages);
    const [input, setInput] = useState('');
    const flatListRef = useRef<FlatList>(null);

    const handleSend = () => {
        if (!input.trim()) return;
        const newMessage: Message = {
            id: Date.now().toString(),
            text: input.trim(),
            senderId: 'user1',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            read: false,
        };
        setMessages([...messages, newMessage]);
        setInput('');
        setTimeout(() => {
            flatListRef.current?.scrollToEnd({ animated: true });
        }, 100);
    };

    const renderMessage = ({ item }: { item: Message }) => {
        const isUser = item.senderId === 'user1';
        return (
            <View style={[styles.messageBubble, isUser ? styles.userBubble : styles.vendorBubble]}>
                <Text style={[styles.messageText, isUser ? styles.userText : styles.vendorText]}>
                    {item.text}
                </Text>
                <Text style={[styles.messageTime, isUser ? styles.userTime : styles.vendorTime]}>
                    {item.timestamp}
                </Text>
            </View>
        );
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            keyboardVerticalOffset={0}
        >
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.vendorInfo}
                    onPress={() => navigation.navigate('VendorProfile', { vendor })}
                >
                    <Image source={{ uri: vendor.avatar }} style={styles.avatar} />
                    <View>
                        <View style={styles.nameRow}>
                            <Text style={styles.vendorName}>{vendor.name}</Text>
                            {vendor.verified && (
                                <Ionicons name="checkmark-circle" size={14} color={Colors.primary} />
                            )}
                        </View>
                        <Text style={styles.onlineStatus}>Online</Text>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity style={styles.moreButton}>
                    <Ionicons name="ellipsis-vertical" size={20} color={Colors.textPrimary} />
                </TouchableOpacity>
            </View>

            {/* Messages */}
            <FlatList
                ref={flatListRef}
                data={messages}
                keyExtractor={(item) => item.id}
                renderItem={renderMessage}
                contentContainerStyle={styles.messageList}
                showsVerticalScrollIndicator={false}
                onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: false })}
            />

            {/* Input */}
            <View style={styles.inputContainer}>
                <TouchableOpacity style={styles.attachButton}>
                    <Ionicons name="attach-outline" size={24} color={Colors.grey500} />
                </TouchableOpacity>
                <TextInput
                    style={styles.input}
                    placeholder="Type a message..."
                    placeholderTextColor={Colors.grey400}
                    value={input}
                    onChangeText={setInput}
                    multiline
                />
                <TouchableOpacity
                    style={[styles.sendButton, input.trim() && styles.sendButtonActive]}
                    onPress={handleSend}
                    disabled={!input.trim()}
                >
                    <Ionicons
                        name="send"
                        size={20}
                        color={input.trim() ? Colors.white : Colors.grey400}
                    />
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.grey50,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingTop: 52,
        paddingBottom: 12,
        backgroundColor: Colors.white,
        borderBottomWidth: 1,
        borderBottomColor: Colors.grey100,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    vendorInfo: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: 4,
        gap: 10,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.grey200,
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    vendorName: {
        fontSize: Fonts.sizes.base,
        fontWeight: Fonts.weights.bold,
        color: Colors.textPrimary,
    },
    onlineStatus: {
        fontSize: Fonts.sizes.sm,
        color: Colors.success,
        marginTop: 1,
    },
    moreButton: {
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    messageList: {
        padding: 16,
        paddingBottom: 8,
    },
    messageBubble: {
        maxWidth: '78%',
        marginBottom: 10,
        borderRadius: Layout.radius.lg,
        padding: 12,
    },
    userBubble: {
        alignSelf: 'flex-end',
        backgroundColor: Colors.primary,
        borderBottomRightRadius: 4,
    },
    vendorBubble: {
        alignSelf: 'flex-start',
        backgroundColor: Colors.white,
        borderBottomLeftRadius: 4,
        ...Layout.shadow.sm,
    },
    messageText: {
        fontSize: Fonts.sizes.md,
        lineHeight: 20,
    },
    userText: {
        color: Colors.white,
    },
    vendorText: {
        color: Colors.textPrimary,
    },
    messageTime: {
        fontSize: Fonts.sizes.xs,
        marginTop: 4,
        alignSelf: 'flex-end',
    },
    userTime: {
        color: 'rgba(255,255,255,0.7)',
    },
    vendorTime: {
        color: Colors.textTertiary,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        paddingHorizontal: 12,
        paddingVertical: 10,
        paddingBottom: 34,
        backgroundColor: Colors.white,
        borderTopWidth: 1,
        borderTopColor: Colors.grey100,
        gap: 8,
    },
    attachButton: {
        width: 42,
        height: 42,
        alignItems: 'center',
        justifyContent: 'center',
    },
    input: {
        flex: 1,
        backgroundColor: Colors.grey100,
        borderRadius: Layout.radius.xl,
        paddingHorizontal: 16,
        paddingVertical: 10,
        fontSize: Fonts.sizes.md,
        maxHeight: 100,
        color: Colors.textPrimary,
    },
    sendButton: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: Colors.grey200,
        alignItems: 'center',
        justifyContent: 'center',
    },
    sendButtonActive: {
        backgroundColor: Colors.primary,
    },
});

export default ChatScreen;
