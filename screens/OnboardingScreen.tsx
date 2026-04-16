import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Dimensions,
    Image,
    TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/colors';
import Fonts from '../constants/fonts';
import Layout from '../constants/layout';
import Button from '../components/Button';

const { width } = Dimensions.get('window');

const slides = [
    {
        id: '1',
        icon: 'storefront-outline' as const,
        title: 'Discover Vendors\nNear You',
        subtitle: 'Find verified vendors in your area selling quality products at great prices.',
        color: Colors.primary,
    },
    {
        id: '2',
        icon: 'cart-outline' as const,
        title: 'Shop with\nConfidence',
        subtitle: 'Browse products, compare prices, and buy directly from trusted sellers.',
        color: Colors.secondary,
    },
    {
        id: '3',
        icon: 'rocket-outline' as const,
        title: 'Start Your\nHustle Today',
        subtitle: 'List your products, reach buyers, and grow your business from your phone.',
        color: '#8B5CF6',
    },
];

interface OnboardingScreenProps {
    navigation: any;
}

const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ navigation }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const scrollRef = useRef<ScrollView>(null);

    const handleNext = () => {
        if (activeIndex < slides.length - 1) {
            scrollRef.current?.scrollTo({ x: (activeIndex + 1) * width, animated: true });
            setActiveIndex(activeIndex + 1);
        } else {
            navigation.replace('Login');
        }
    };

    const handleSkip = () => {
        navigation.replace('Login');
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
                <Text style={styles.skipText}>Skip</Text>
            </TouchableOpacity>

            <ScrollView
                ref={scrollRef}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onMomentumScrollEnd={(e) => {
                    setActiveIndex(Math.round(e.nativeEvent.contentOffset.x / width));
                }}
            >
                {slides.map((slide) => (
                    <View key={slide.id} style={styles.slide}>
                        <View style={[styles.iconCircle, { backgroundColor: slide.color + '15' }]}>
                            <Ionicons name={slide.icon} size={80} color={slide.color} />
                        </View>
                        <Text style={styles.title}>{slide.title}</Text>
                        <Text style={styles.subtitle}>{slide.subtitle}</Text>
                    </View>
                ))}
            </ScrollView>

            <View style={styles.footer}>
                <View style={styles.indicators}>
                    {slides.map((_, index) => (
                        <View
                            key={index}
                            style={[
                                styles.indicator,
                                index === activeIndex && styles.activeIndicator,
                            ]}
                        />
                    ))}
                </View>

                <Button
                    title={activeIndex === slides.length - 1 ? 'Get Started' : 'Next'}
                    onPress={handleNext}
                    fullWidth
                    size="lg"
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
    },
    skipButton: {
        position: 'absolute',
        top: 60,
        right: 24,
        zIndex: 10,
    },
    skipText: {
        fontSize: Fonts.sizes.base,
        fontWeight: Fonts.weights.medium,
        color: Colors.textSecondary,
    },
    slide: {
        width,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 40,
        paddingTop: 100,
    },
    iconCircle: {
        width: 180,
        height: 180,
        borderRadius: 90,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 48,
    },
    title: {
        fontSize: Fonts.sizes['4xl'],
        fontWeight: Fonts.weights.extrabold,
        color: Colors.textPrimary,
        textAlign: 'center',
        lineHeight: 42,
        marginBottom: 16,
    },
    subtitle: {
        fontSize: Fonts.sizes.base,
        color: Colors.textSecondary,
        textAlign: 'center',
        lineHeight: 24,
    },
    footer: {
        paddingHorizontal: 24,
        paddingBottom: 50,
        gap: 24,
    },
    indicators: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 8,
    },
    indicator: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: Colors.grey300,
    },
    activeIndicator: {
        width: 32,
        backgroundColor: Colors.primary,
    },
});

export default OnboardingScreen;
