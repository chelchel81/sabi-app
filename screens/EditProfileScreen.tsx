import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/colors';
import Layout from '../constants/layout';
import Header from '../components/Header';
import Input from '../components/Input';
import Button from '../components/Button';
import { useAuth } from '../hooks/useAuth';

interface EditProfileScreenProps {
    navigation: any;
}

const EditProfileScreen: React.FC<EditProfileScreenProps> = ({ navigation }) => {
    const { user, updateProfile } = useAuth();
    const [name, setName] = useState(user?.name || '');
    const [email, setEmail] = useState(user?.email || '');
    const [phone, setPhone] = useState(user?.phone || '');
    const [location, setLocation] = useState(user?.location || '');

    const handleSave = () => {
        updateProfile({ name, email, phone, location });
        Alert.alert('Success', 'Profile updated successfully!');
        navigation.goBack();
    };

    return (
        <View style={styles.container}>
            <Header title="Edit Profile" onBack={() => navigation.goBack()} />

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.avatarSection}>
                    <Image
                        source={{ uri: user?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200' }}
                        style={styles.avatar}
                    />
                    <TouchableOpacity style={styles.cameraButton}>
                        <Ionicons name="camera" size={18} color={Colors.white} />
                    </TouchableOpacity>
                </View>

                <Input label="Full Name" placeholder="Enter your name" value={name} onChangeText={setName} icon="person-outline" />
                <Input label="Email" placeholder="Enter your email" value={email} onChangeText={setEmail} keyboardType="email-address" icon="mail-outline" />
                <Input label="Phone" placeholder="Enter your phone" value={phone} onChangeText={setPhone} keyboardType="phone-pad" icon="call-outline" />
                <Input label="Location" placeholder="Enter your location" value={location} onChangeText={setLocation} icon="location-outline" />

                <Button title="Save Changes" onPress={handleSave} fullWidth size="lg" style={{ marginTop: 16 }} />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
    },
    content: {
        padding: 16,
        paddingBottom: 40,
    },
    avatarSection: {
        alignItems: 'center',
        marginVertical: 24,
        position: 'relative',
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: Colors.grey200,
    },
    cameraButton: {
        position: 'absolute',
        bottom: 0,
        right: '35%',
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: Colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 3,
        borderColor: Colors.white,
    },
});

export default EditProfileScreen;
