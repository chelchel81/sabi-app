import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/colors';
import Fonts from '../constants/fonts';
import Layout from '../constants/layout';
import Button from '../components/Button';
import { useAuth } from '../hooks/useAuth';

interface OTPScreenProps {
    navigation: any;
    route: any;
}

const OTPScreen: React.FC<OTPScreenProps> = ({ navigation, route }) => {
    const phone = route.params?.phone || '+234 XXX XXX XXXX';
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [timer, setTimer] = useState(60);
    const inputRefs = useRef<TextInput[]>([]);
    const { verifyOTP, isLoading } = useAuth();

    useEffect(() => {
        const interval = setInterval(() => {
            setTimer((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const handleChange = (text: string, index: number) => {
        const newOtp = [...otp];
        newOtp[index] = text;
        setOtp(newOtp);

        if (text && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyPress = (e: any, index: number) => {
        if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleVerify = async () => {
        const code = otp.join('');
        const success = await verifyOTP(code);
        if (success) {
            navigation.replace('MainTabs');
        }
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.backButton}
                onPress={() => navigation.goBack()}
            >
                <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>

            <View style={styles.header}>
                <View style={styles.iconCircle}>
                    <Ionicons name="chatbox-ellipses-outline" size={40} color={Colors.primary} />
                </View>
                <Text style={styles.title}>Verify OTP</Text>
                <Text style={styles.subtitle}>
                    We sent a 6-digit code to {phone}
                </Text>
            </View>

            <View style={styles.otpContainer}>
                {otp.map((digit, index) => (
                    <TextInput
                        key={index}
                        ref={(ref) => { if (ref) inputRefs.current[index] = ref; }}
                        style={[styles.otpInput, digit && styles.otpInputFilled]}
                        value={digit}
                        onChangeText={(text) => handleChange(text, index)}
                        onKeyPress={(e) => handleKeyPress(e, index)}
                        keyboardType="numeric"
                        maxLength={1}
                        selectTextOnFocus
                    />
                ))}
            </View>

            <Button
                title="Verify"
                onPress={handleVerify}
                fullWidth
                size="lg"
                loading={isLoading}
                disabled={otp.some((d) => !d)}
                style={{ marginTop: 32 }}
            />

            <View style={styles.resendContainer}>
                {timer > 0 ? (
                    <Text style={styles.timerText}>Resend code in {timer}s</Text>
                ) : (
                    <TouchableOpacity onPress={() => setTimer(60)}>
                        <Text style={styles.resendText}>Resend Code</Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
        paddingHorizontal: 24,
        paddingTop: 60,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.grey100,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 32,
    },
    header: {
        alignItems: 'center',
        marginBottom: 40,
    },
    iconCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: Colors.primaryLight,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
    },
    title: {
        fontSize: Fonts.sizes['2xl'],
        fontWeight: Fonts.weights.extrabold,
        color: Colors.textPrimary,
        marginBottom: 8,
    },
    subtitle: {
        fontSize: Fonts.sizes.md,
        color: Colors.textSecondary,
        textAlign: 'center',
    },
    otpContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 10,
    },
    otpInput: {
        width: 48,
        height: 56,
        borderWidth: 1.5,
        borderColor: Colors.grey200,
        borderRadius: Layout.radius.lg,
        textAlign: 'center',
        fontSize: Fonts.sizes.xl,
        fontWeight: Fonts.weights.bold,
        color: Colors.textPrimary,
        backgroundColor: Colors.grey50,
    },
    otpInputFilled: {
        borderColor: Colors.primary,
        backgroundColor: Colors.primaryLight,
    },
    resendContainer: {
        alignItems: 'center',
        marginTop: 24,
    },
    timerText: {
        fontSize: Fonts.sizes.md,
        color: Colors.textTertiary,
    },
    resendText: {
        fontSize: Fonts.sizes.md,
        fontWeight: Fonts.weights.bold,
        color: Colors.primary,
    },
});

export default OTPScreen;
