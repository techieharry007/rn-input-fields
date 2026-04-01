/**
 * My Rides screen – view upcoming, published, and past rides
 *
 * @component
 */
import React, { useState } from 'react';
import {
    View,
    ScrollView,
    TouchableOpacity,
    Image,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import TextComp from '@/components/TextComp';
import WrapperContainer from '@/components/WrapperContainer';

import { useTheme } from '@/context/ThemeContext';
import useIsRTL from '@/hooks/useIsRTL';

import { commonColors } from '@/styles/colors';

import type { MyRide, RideType } from './myRidesScreen.types';
import useRTLStyles from './styles';

const MOCK_RIDES: Record<RideType, MyRide[]> = {
    upcoming: [
        {
            id: '1',
            type: 'passenger',
            from: 'New York, NY',
            to: 'Boston, MA',
            date: 'Feb 24, 2026',
            time: '08:00 AM',
            driver: {
                name: 'Sarah Johnson',
                avatar: 'https://i.pravatar.cc/150?img=1',
                rating: 4.9,
            },
            price: 25,
            status: 'confirmed',
            seatsBooked: 2,
        },
        {
            id: '1',
            type: 'passenger',
            from: 'New York, NY',
            to: 'Boston, MA',
            date: 'Feb 24, 2026',
            time: '08:00 AM',
            driver: {
                name: 'Sarah Johnson',
                avatar: 'https://i.pravatar.cc/150?img=1',
                rating: 4.9,
            },
            price: 25,
            status: 'confirmed',
            seatsBooked: 2,
        },
        {
            id: '1',
            type: 'passenger',
            from: 'New York, NY',
            to: 'Boston, MA',
            date: 'Feb 24, 2026',
            time: '08:00 AM',
            driver: {
                name: 'Sarah Johnson',
                avatar: 'https://i.pravatar.cc/150?img=1',
                rating: 4.9,
            },
            price: 25,
            status: 'confirmed',
            seatsBooked: 2,
        },
        {
            id: '1',
            type: 'passenger',
            from: 'New York, NY',
            to: 'Boston, MA',
            date: 'Feb 24, 2026',
            time: '08:00 AM',
            driver: {
                name: 'Sarah Johnson',
                avatar: 'https://i.pravatar.cc/150?img=1',
                rating: 4.9,
            },
            price: 25,
            status: 'confirmed',
            seatsBooked: 2,
        },
        
    ],
    past: [],
    published: [],
};

const MyRidesScreen = () => {
    const { theme } = useTheme();
    const isRTL = useIsRTL();
    const styles = useRTLStyles(isRTL, theme);
    const { t } = useTranslation();

    const [activeTab, setActiveTab] = useState<RideType>('upcoming');
    const rides = MOCK_RIDES[activeTab];

    const emptyKey =
        activeTab === 'upcoming'
            ? 'NO_UPCOMING_RIDES'
            : activeTab === 'published'
                ? 'NO_PUBLISHED_RIDES'
                : 'NO_PAST_RIDES';

    return (
        <WrapperContainer style={styles.container}>
            <View style={styles.header}>
                <TextComp text="MY_RIDES" style={styles.title} />

                <View style={styles.tabs}>
                    {(['upcoming', 'published', 'past'] as RideType[]).map((tab) => (
                        <TouchableOpacity
                            key={tab}
                            onPress={() => setActiveTab(tab)}
                            style={[styles.tab, activeTab === tab && styles.activeTab]}
                            activeOpacity={0.8}
                        >
                            <TextComp
                                isDynamic
                                text={t(tab === 'upcoming' ? 'UPCOMING' : tab === 'published' ? 'PUBLISHED' : 'PAST')}
                                style={[styles.tabText, activeTab === tab && styles.activeTabText]}
                            />
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {rides.length === 0 ? (
                    <View style={styles.empty}>
                        <MaterialCommunityIcons
                            name="calendar-blank-outline"
                            size={48}
                            color={commonColors.gray300}
                        />
                        <TextComp text={emptyKey} style={styles.emptyText} />
                    </View>
                ) : (
                    rides.map((ride) => (
                        <View key={ride.id} style={styles.card}>
                            <View style={styles.badgeWrapper}>
                                <TextComp
                                    isDynamic
                                    text={ride.type === 'driver' ? t('YOUR_RIDE') : t('BOOKED_RIDE')}
                                    style={[
                                        styles.badge,
                                        ride.type === 'driver' ? styles.badgeDriver : styles.badgePassenger,
                                    ]}
                                />
                            </View>

                            <View style={styles.route}>
                                <View style={styles.routeDotCol}>
                                    <View style={styles.dotBlue} />
                                    <View style={styles.routeLine} />
                                    <View style={styles.dotGreen} />
                                </View>
                                <View style={styles.routeText}>
                                    <TextComp isDynamic text={ride.from} style={styles.routeFromTo} />
                                    <TextComp isDynamic text={ride.to} style={styles.routeFromTo} />
                                </View>
                            </View>

                            <View style={styles.meta}>
                                <View style={styles.metaItem}>
                                    <MaterialCommunityIcons
                                        name="calendar-outline"
                                        size={14}
                                        color={commonColors.gray400}
                                    />
                                    <TextComp isDynamic text={ride.date} style={styles.metaText} />
                                </View>
                                <View style={styles.metaItem}>
                                    <MaterialCommunityIcons
                                        name="clock-outline"
                                        size={14}
                                        color={commonColors.gray400}
                                    />
                                    <TextComp isDynamic text={ride.time} style={styles.metaText} />
                                </View>
                            </View>

                            {ride.type === 'passenger' && ride.driver && (
                                <View style={styles.info}>
                                    <View style={styles.rowBetween}>
                                        <View style={styles.row}>
                                            <Image
                                                source={{ uri: ride.driver.avatar }}
                                                style={styles.avatar}
                                            />
                                            <View style={styles.driverInfo}>
                                                <TextComp
                                                    isDynamic
                                                    text={ride.driver.name}
                                                    style={styles.driverName}
                                                />
                                                <View style={styles.rating}>
                                                    <MaterialCommunityIcons
                                                        name="star"
                                                        size={12}
                                                        color={commonColors.warning}
                                                    />
                                                    <TextComp
                                                        isDynamic
                                                        text={String(ride.driver.rating)}
                                                        style={styles.ratingText}
                                                    />
                                                </View>
                                            </View>
                                        </View>
                                        <View style={styles.priceBlock}>
                                            <TextComp
                                                isDynamic
                                                text={`$${ride.price}`}
                                                style={styles.price}
                                            />
                                            {ride.seatsBooked != null && (
                                                <TextComp
                                                    text="SEATS_BOOKED"
                                                    values={{ count: ride.seatsBooked }}
                                                    style={styles.small}
                                                />
                                            )}
                                        </View>
                                    </View>
                                </View>
                            )}

                            {activeTab === 'upcoming' && (
                                <View style={styles.actions}>
                                    <TouchableOpacity style={styles.outlineBtn} activeOpacity={0.8}>
                                        <TextComp text="VIEW_DETAILS" style={styles.outlineBtnText} />
                                    </TouchableOpacity>
                                    {ride.type === 'passenger' && (
                                        <TouchableOpacity style={styles.dangerBtn} activeOpacity={0.8}>
                                            <TextComp text="CANCEL" style={styles.dangerBtnText} />
                                        </TouchableOpacity>
                                    )}
                                </View>
                            )}
                        </View>
                    ))
                )}
            </ScrollView>
        </WrapperContainer>
    );
};

export default MyRidesScreen;
