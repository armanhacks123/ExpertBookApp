import axios from 'axios';

import { BASE_URL } from '../utils/constants';

const api = axios.create({
    baseURL: BASE_URL,
});

export default api;

export const getExperts = async () => {

    const response = await api.get(
        '/experts',
    );

    return response.data;
};

export const getExpertDetails =
    async id => {

        const response = await api.get(
            `/experts/${id}`,
        );

        return response.data;
    };

export const createBooking =
    async data => {

        const response = await api.post(
            '/bookings',
            data,
        );

        return response.data;
    };

export const getBookingsByEmail =
    async email => {

        const response = await api.get(
            `/bookings?email=${email}`,
        );

        return response.data;
    };