import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    Dimensions,
    TouchableOpacity,
} from 'react-native';
import Colors from '../constants/colors';
import Fonts from '../constants/fonts';
import Layout from '../constants/layout';
import { Banner } from '../types';

interface BannerCarouselProps {
    banners: Banner[];
}

const { width } = Dimensions.get('window');
const BANNER_WIDTH = width - 32;

const BannerCarousel: React.FC<BannerCarouselProps> = ({ banners }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const scrollRef = useRef<ScrollView>(null);

    useEffect(() => {
        const interval = setInterval(() => {
            const nextIndex = (activeIndex + 1) % banners.length;
            scrollRef.current?.scrollTo({ x: nextIndex * BANNER_WIDTH, animated: true });
            setActiveIndex(nextIndex);
        }, 4000);
        return () => clearInterval(interval);
    }, [activeIndex, banners.length]);

    const handleScroll = (event: any) => {
        const index = Math.round(event.nativeEvent.contentOffset.x / BANNER_WIDTH);
        setActiveIndex(index);
    };

    return (
        <View style={styles.container}>
            <ScrollView
                ref={scrollRef}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onMomentumScrollEnd={handleScroll}
                decelerationRate="fast"
                snapToInterval={BANNER_WIDTH}
                contentContainerStyle={{ gap: 0 }}
            >
                {banners.map((banner) => (
                    <TouchableOpacity key={banner.id} activeOpacity={0.9}>
                        <View style={[styles.banner, { backgroundColor: banner.color }]}>
                            <Image source={{ uri: banner.image }} style={styles.bannerImage} />
                            <View style={styles.bannerOverlay}>
                                <Text style={styles.bannerTitle}>{banner.title}</Text>
                                <Text style={styles.bannerSubtitle}>{banner.subtitle}</Text>
                                <View style={styles.shopButton}>
                                    <Text style={styles.shopButtonText}>Shop Now</Text>
                                </View>
                            </View>
                        </View>
                    </TouchableOpacity>
                ))}
            </ScrollView>
            <View style={styles.indicators}>
                {banners.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.indicator,
                            index === activeIndex && styles.activeIndicator,
                        ]}
                    />
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginVertical: 16,
    },
    banner: {
        width: BANNER_WIDTH,
        height: 160,
        borderRadius: Layout.radius.xl,
        overflow: 'hidden',
        marginHorizontal: 16,
    },
    bannerImage: {
        ...StyleSheet.absoluteFillObject,
        width: '100%',
        height: '100%',
        opacity: 0.3,
    },
    bannerOverlay: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
    },
    bannerTitle: {
        fontSize: Fonts.sizes['2xl'],
        fontWeight: Fonts.weights.extrabold,
        color: Colors.white,
        marginBottom: 4,
    },
    bannerSubtitle: {
        fontSize: Fonts.sizes.md,
        color: 'rgba(255,255,255,0.9)',
        marginBottom: 14,
    },
    shopButton: {
        backgroundColor: Colors.white,
        alignSelf: 'flex-start',
        paddingHorizontal: 18,
        paddingVertical: 8,
        borderRadius: Layout.radius.full,
    },
    shopButtonText: {
        fontSize: Fonts.sizes.sm,
        fontWeight: Fonts.weights.bold,
        color: Colors.primary,
    },
    indicators: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 12,
        gap: 6,
    },
    indicator: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: Colors.grey300,
    },
    activeIndicator: {
        width: 24,
        backgroundColor: Colors.primary,
    },
});

export default BannerCarousel;
