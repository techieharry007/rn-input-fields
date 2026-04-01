/**
 * Types for the My Rides screen
 */

export type RideType = 'upcoming' | 'past' | 'published';

export interface MyRide {
    id: string;
    type: 'passenger' | 'driver';
    from: string;
    to: string;
    date: string;
    time: string;
    driver?: {
        name: string;
        avatar: string;
        rating: number;
    };
    passengers?: Array<{
        name: string;
        avatar: string;
    }>;
    price: number;
    status: 'confirmed' | 'completed' | 'cancelled';
    seatsBooked?: number;
    seatsAvailable?: number;
}
