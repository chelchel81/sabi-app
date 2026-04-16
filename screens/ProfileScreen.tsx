import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/colors';
import Fonts from '../constants/fonts';
import Layout from '../constants/layout';
import { useAuth } from '../hooks/useAuth';

interface ProfileScreenProps {
    navigation: any;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation }) => {
    const { user, logout } = useAuth();

    const menuItems = [
        { icon: 'person-outline' as const, label: 'Edit Profile', screen: 'EditProfile' },
        { icon: 'receipt-outline' as const, label: 'My Orders', screen: 'Orders' },
        { icon: 'heart-outline' as const, label: 'Wishlist', screen: 'Wishlist' },
        { icon: 'notifications-outline' as const, label: 'Notifications', screen: 'Notifications' },
        { icon: 'location-outline' as const, label: 'Delivery Addresses', screen: null },
        { icon: 'card-outline' as const, label: 'Payment Methods', screen: null },
        { icon: 'shield-checkmark-outline' as const, label: 'Privacy & Security', screen: null },
        { icon: 'help-circle-outline' as const, label: 'Help & Support', screen: null },
        { icon: 'information-circle-outline' as const, label: 'About Sabi', screen: null },
    ];

    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Profile Header */}
                <View style={styles.profileHeader}>
                    <Image
                        source={{ uri: user?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200' }}
                        style={styles.avatar}
                    />
                    <Text style={styles.name}>{user?.name || 'Chinedu Okafor'}</Text>
                    <Text style={styles.email}>{user?.email || 'chinedu@email.com'}</Text>
                    <TouchableOpacity
                        style={styles.editButton}
                        onPress={() => navigation.navigate('EditProfile')}
                    >
                        <Ionicons name="create-outline" size={16} color={Colors.primary} />
                        <Text style={styles.editButtonText}>Edit Profile</Text>
                    </TouchableOpacity>
                </View>

                {/* Menu Items */}
                <View style={styles.menuSection}>
                    {menuItems.map((item, index) => (
                        <TouchableOpacity
                            key={index}
                            style={styles.menuItem}
                            onPress={() => item.screen && navigation.navigate(item.screen)}
                            activeOpacity={0.7}
                        >
                            <View style={styles.menuLeft}>
                                <View style={styles.menuIconContainer}>
                                    <Ionicons name={item.icon} size={20} color={Colors.primary} />
                                </View>
                                <Text style={styles.menuLabel}>{item.label}</Text>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color={Colors.grey400} />
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Logout */}
                <TouchableOpacity
                    style={styles.logoutButton}
                    onPress={() => {
                        logout();
                        navigation.replace('Login');
                    }}
                >
                    <Ionicons name="log-out-outline" size={22} color={Colors.error} />
                    <Text style={styles.logoutText}>Log Out</Text>
                </TouchableOpacity>

                <Text style={styles.version}>Version 1.0.0</Text>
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
    profileHeader: {
        backgroundColor: Colors.white,
        alignItems: 'center',
        paddingTop: 60,
        paddingBottom: 24,
        paddingHorizontal: 16,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: Colors.grey200,
        marginBottom: 14,
    },
    name: {
        fontSize: Fonts.sizes.xl,
        fontWeight: Fonts.weights.bold,
        color: Colors.textPrimary,
        marginBottom: 4,
    },
    email: {
        fontSize: Fonts.sizes.md,
        color: Colors.textSecondary,
        marginBottom: 14,
    },
    editButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        borderWidth: 1.5,
        borderColor: Colors.primary,
        borderRadius: Layout.radius.full,
        paddingHorizontal: 18,
        paddingVertical: 8,
    },
    editButtonText: {
        fontSize: Fonts.sizes.md,
        fontWeight: Fonts.weights.semibold,
        color: Colors.primary,
    },
    menuSection: {
        backgroundColor: Colors.white,
        marginTop: 12,
        paddingHorizontal: 16,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: Colors.grey50,
    },
    menuLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
    },
    menuIconContainer: {
        width: 38,
        height: 38,
        borderRadius: 12,
        backgroundColor: Colors.primaryLight,
        alignItems: 'center',
        justifyContent: 'center',
    },
    menuLabel: {
        fontSize: Fonts.sizes.base,
        fontWeight: Fonts.weights.medium,
        color: Colors.textPrimary,
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        marginTop: 24,
        marginHorizontal: 16,
        paddingVertical: 16,
        backgroundColor: Colors.errorLight,
        borderRadius: Layout.radius.lg,
    },
    logoutText: {
        fontSize: Fonts.sizes.base,
        fontWeight: Fonts.weights.semibold,
        color: Colors.error,
    },
    version: {
        textAlign: 'center',
        fontSize: Fonts.sizes.sm,
        color: Colors.textTertiary,
        marginTop: 20,
    },
});

export default ProfileScreen;
