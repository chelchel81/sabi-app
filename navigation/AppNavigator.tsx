import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/colors';
import Fonts from '../constants/fonts';
import Badge from '../components/Badge';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';

// Auth Screens
import SplashScreen from '../screens/SplashScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import OTPScreen from '../screens/OTPScreen';

// Main Screens
import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import CartScreen from '../screens/CartScreen';
import CheckoutScreen from '../screens/CheckoutScreen';
import OrdersScreen from '../screens/OrdersScreen';
import OrderDetailScreen from '../screens/OrderDetailScreen';
import CategoriesScreen from '../screens/CategoriesScreen';
import CategoryProductsScreen from '../screens/CategoryProductsScreen';
import VendorProfileScreen from '../screens/VendorProfileScreen';
import ChatScreen from '../screens/ChatScreen';
import ChatListScreen from '../screens/ChatListScreen';
import ProfileScreen from '../screens/ProfileScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import WishlistScreen from '../screens/WishlistScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TabIcon = ({
    name,
    focused,
    badge,
}: {
    name: keyof typeof Ionicons.glyphMap;
    focused: boolean;
    badge?: number;
}) => (
    <View style={{ position: 'relative' }}>
        <Ionicons
            name={name}
            size={24}
            color={focused ? Colors.primary : Colors.grey400}
        />
        {badge !== undefined && badge > 0 && <Badge count={badge} />}
    </View>
);

const MainTabs = () => {
    const { itemCount } = useCart();

    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: Colors.white,
                    borderTopColor: Colors.grey100,
                    borderTopWidth: 1,
                    height: 84,
                    paddingTop: 8,
                    paddingBottom: 28,
                },
                tabBarActiveTintColor: Colors.primary,
                tabBarInactiveTintColor: Colors.grey400,
                tabBarLabelStyle: {
                    fontSize: Fonts.sizes.xs,
                    fontWeight: Fonts.weights.semibold,
                    marginTop: 2,
                },
            }}
        >
            <Tab.Screen
                name="Home"
                component={HomeScreen}
                options={{
                    tabBarIcon: ({ focused }) => (
                        <TabIcon name={focused ? 'home' : 'home-outline'} focused={focused} />
                    ),
                }}
            />
            <Tab.Screen
                name="Explore"
                component={CategoriesScreen}
                options={{
                    tabBarIcon: ({ focused }) => (
                        <TabIcon name={focused ? 'compass' : 'compass-outline'} focused={focused} />
                    ),
                }}
            />
            <Tab.Screen
                name="Cart"
                component={CartScreen}
                options={{
                    tabBarIcon: ({ focused }) => (
                        <TabIcon
                            name={focused ? 'cart' : 'cart-outline'}
                            focused={focused}
                            badge={itemCount}
                        />
                    ),
                }}
            />
            <Tab.Screen
                name="Messages"
                component={ChatListScreen}
                options={{
                    tabBarIcon: ({ focused }) => (
                        <TabIcon
                            name={focused ? 'chatbubbles' : 'chatbubbles-outline'}
                            focused={focused}
                            badge={3}
                        />
                    ),
                }}
            />
            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    tabBarIcon: ({ focused }) => (
                        <TabIcon name={focused ? 'person' : 'person-outline'} focused={focused} />
                    ),
                }}
            />
        </Tab.Navigator>
    );
};

const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
                {/* Auth Flow */}
                <Stack.Screen name="Splash" component={SplashScreen} options={{ animation: 'fade' }} />
                <Stack.Screen name="Onboarding" component={OnboardingScreen} options={{ animation: 'fade' }} />
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="Register" component={RegisterScreen} />
                <Stack.Screen name="OTP" component={OTPScreen} />

                {/* Main App */}
                <Stack.Screen name="MainTabs" component={MainTabs} options={{ animation: 'fade' }} />

                {/* Stack Screens */}
                <Stack.Screen name="Search" component={SearchScreen} options={{ animation: 'fade' }} />
                <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
                <Stack.Screen name="Checkout" component={CheckoutScreen} />
                <Stack.Screen name="Orders" component={OrdersScreen} />
                <Stack.Screen name="OrderDetail" component={OrderDetailScreen} />
                <Stack.Screen name="Categories" component={CategoriesScreen} />
                <Stack.Screen name="CategoryProducts" component={CategoryProductsScreen} />
                <Stack.Screen name="VendorProfile" component={VendorProfileScreen} />
                <Stack.Screen name="Chat" component={ChatScreen} />
                <Stack.Screen name="EditProfile" component={EditProfileScreen} />
                <Stack.Screen name="Notifications" component={NotificationsScreen} />
                <Stack.Screen name="Wishlist" component={WishlistScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
