import React, { useState } from 'react';


import {
    View,
    Text,
    TextInput,
    Button,
    FlatList,
} from 'react-native';

import api from '../services/api';

export default function MyBookingsScreen() {

    const [email, setEmail] =
        useState('');

    const [bookings, setBookings] =
        useState([]);

    const fetchBookings = async () => {

        try {

            const response = await api.get(
                `/bookings?email=${email}`,
            );

            setBookings(response.data);

        } catch (err) {

            console.log(err);
        }
    };

    return (
        <View style={{ flex: 1, padding: 15 }}>

            <TextInput
                placeholder="Enter Email"
                value={email}
                onChangeText={setEmail}
                style={{
                    borderWidth: 1,
                    padding: 10,
                    borderRadius: 8,
                    marginBottom: 10,
                }}
            />

            <Button
                title="Get Bookings"
                onPress={fetchBookings}
            />

            <FlatList
                data={bookings}
                keyExtractor={item => item._id}
                renderItem={({ item }) => (

                    <View
                        style={{
                            backgroundColor: '#fff',
                            padding: 15,
                            marginVertical: 8,
                            borderRadius: 10,
                            elevation: 3,
                        }}
                    >

                        <Text
                            style={{
                                fontWeight: 'bold',
                                fontSize: 16,
                            }}
                        >
                            {item.expertId?.name}
                        </Text>

                        <Text>
                            {item.date} - {item.time}
                        </Text>

                        <Text>
                            Status: {item.status}
                        </Text>

                    </View>
                )}
            />
        </View>
    );
}