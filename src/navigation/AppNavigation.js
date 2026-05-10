import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import ExpertListScreen from '../screens/ExpertListScreen'
import ExpertDetailScreen from '../screens/ExpertDetailsScreen'
import BookingScreen from '../screens/BookingScreen'
import MyBookingScreen from '../screens/MyBookingScreen'

const Stack = createNativeStackNavigator();

const AppNavigation = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen name='ExpertListScreen' component={ExpertListScreen} options={{ headerShown: false }} />
                <Stack.Screen name='ExpertDetailScreen' component={ExpertDetailScreen} options={{ headerShown: false }} />
                <Stack.Screen name='BookingScreen' component={BookingScreen} options={{ headerShown: false }} />
                <Stack.Screen name='MyBookingsScreen' component={MyBookingScreen} options={{ headerShown: false }} />

            </Stack.Navigator>
        </NavigationContainer>
    )
}
export default AppNavigation;