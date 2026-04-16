import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/colors';
import Fonts from '../constants/fonts';

interface SplashScreenProps {
    navigation: any;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ navigation }) => {
    const fadeAnim = new Animated.Value(0);
    const scaleAnim = new Animated.Value(0.8);

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 800,
                useNativeDriver: true,
            }),
            Animated.spring(scaleAnim, {
                toValue: 1,
                tension: 50,
                friction: 7,
                useNativeDriver: true,
            }),
        ]).start();

        const timer = setTimeout(() => {
            navigation.replace('Onboarding');
        }, 2500);

        return () => clearTimeout(timer);
    }, []);

    return (
        <View style={styles.container}>
            <Animated.View
                style={[
                    styles.logoContainer,
                    { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
                ]}
            >
                <View style={styles.logoCircle}>
                    <Ionicons name="storefront" size={48} color={Colors.white} />
                </View>
                <Text style={styles.appName}>sabi</Text>
                <Text style={styles.tagline}>Buy & Sell with Ease</Text>
            </Animated.View>
            <Animated.Text style={[styles.footer, { opacity: fadeAnim }]}>
                Your marketplace, your hustle
            </Animated.Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoContainer: {
        alignItems: 'center',
    },
    logoCircle: {
        width: 100,
        height: 100,
        borderRadius: 30,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
    },
    appName: {
        fontSize: 48,
        fontWeight: Fonts.weights.extrabold,
        color: Colors.white,
        letterSpacing: 2,
    },
    tagline: {
        fontSize: Fonts.sizes.lg,
        color: 'rgba(255,255,255,0.8)',
        marginTop: 8,
    },
    footer: {
        position: 'absolute',
        bottom: 60,
        fontSize: Fonts.sizes.md,
        color: 'rgba(255,255,255,0.6)',
    },
});

export default SplashScreen;
