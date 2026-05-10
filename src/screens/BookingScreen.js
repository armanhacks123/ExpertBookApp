import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { createBooking } from '../services/api';

export default function BookingScreen({ route, navigation }) {

    const { expert, date, time } = route.params;

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [notes, setNotes] = useState('');

    const handleBooking = async () => {
        if (!name || !email || !phone) {
            Alert.alert('Error', 'Fill all required fields');
            return;
        }

        if (!email.includes('@')) {
            Alert.alert('Error', 'Invalid email');
            return;
        }

        try {
            await createBooking({
                expertId: expert._id,
                name,
                email,
                phone,
                date,
                time,
                notes,
            });

            Alert.alert('Success', 'Booking successful');
            navigation.goBack();

        } catch (err) {
            Alert.alert(
                'Error',
                err.response?.data?.message || 'Booking failed'
            );
        }
    };

    return (
        <View style={{ flex: 1, backgroundColor: '#f5f7fb', padding: 15 }}>

            <View style={{ backgroundColor: '#fff', padding: 15, borderRadius: 15, elevation: 3 }}>

                <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 10 }}>
                    Book Session
                </Text>

                <Text>Expert: {expert.name}</Text>
                <Text>Date: {date}</Text>
                <Text>Time: {time}</Text>

                <TextInput placeholder="Name" value={name} onChangeText={setName}
                    style={{ borderWidth: 1, marginTop: 10, padding: 10, borderRadius: 10 }} />

                <TextInput placeholder="Email" value={email} onChangeText={setEmail}
                    style={{ borderWidth: 1, marginTop: 10, padding: 10, borderRadius: 10 }} />

                <TextInput placeholder="Phone" value={phone} onChangeText={setPhone}
                    style={{ borderWidth: 1, marginTop: 10, padding: 10, borderRadius: 10 }} />

                <TextInput placeholder="Notes" value={notes} onChangeText={setNotes} multiline
                    style={{ borderWidth: 1, marginTop: 10, padding: 10, borderRadius: 10, height: 80 }} />

                <View style={{ marginTop: 15 }}>
                    <Button title="Book Session" onPress={handleBooking} />
                </View>

            </View>

        </View>
    );
}