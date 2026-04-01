/**
 * Publish screen – offer a ride (route, date/time, seats, price)
 *
 * @component
 */
import React, { useState, useMemo } from 'react';
import {
    View,
    ScrollView,
    TouchableOpacity,
    TextInput,
    FlatList,
    Alert,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { MaterialCommunityIcons } from '@expo/vector-icons';
// import MapView, { Marker, Polyline } from 'react-native-maps';

import TextComp from '@/components/TextComp';
import WrapperContainer from '@/components/WrapperContainer';
import ModalComp from '@/components/ModalComp';

import { useTheme } from '@/context/ThemeContext';
import useIsRTL from '@/hooks/useIsRTL';

import { commonColors, Colors } from '@/styles/colors';

import useRTLStyles from './styles';

const MOCK_LOCATIONS = [
    'New York', 'Boston', 'Los Angeles', 'San Francisco', 'Chicago', 'Detroit',
    'Philadelphia', 'Houston', 'Phoenix', 'San Antonio', 'San Diego', 'Dallas',
    'Austin', 'Seattle', 'Denver', 'Washington DC', 'Miami', 'Atlanta', 'Las Vegas', 'Portland', 'Minneapolis',
];

const LOCATION_COORDINATES: Record<string, { latitude: number; longitude: number }> = {
    'New York': { latitude: 40.7128, longitude: -74.006 },
    'Boston': { latitude: 42.3601, longitude: -71.0589 },
    'Los Angeles': { latitude: 34.0522, longitude: -118.2437 },
    'San Francisco': { latitude: 37.7749, longitude: -122.4194 },
    'Chicago': { latitude: 41.8781, longitude: -87.6298 },
    'Detroit': { latitude: 42.3314, longitude: -83.0458 },
    'Philadelphia': { latitude: 39.9526, longitude: -75.1652 },
    'Houston': { latitude: 29.7604, longitude: -95.3698 },
    'Phoenix': { latitude: 33.4484, longitude: -112.074 },
    'San Antonio': { latitude: 29.4241, longitude: -98.4936 },
    'San Diego': { latitude: 32.7157, longitude: -117.1611 },
    'Dallas': { latitude: 32.7767, longitude: -96.797 },
    'Austin': { latitude: 30.2672, longitude: -97.7431 },
    'Seattle': { latitude: 47.6062, longitude: -122.3321 },
    'Denver': { latitude: 39.7392, longitude: -104.9903 },
    'Washington DC': { latitude: 38.9072, longitude: -77.0369 },
    'Miami': { latitude: 25.7617, longitude: -80.1918 },
    'Atlanta': { latitude: 33.749, longitude: -84.388 },
    'Las Vegas': { latitude: 36.1699, longitude: -115.1398 },
    'Portland': { latitude: 45.5152, longitude: -122.6784 },
    'Minneapolis': { latitude: 44.9778, longitude: -93.265 },
};

const SEAT_OPTIONS = ['1', '2', '3', '4'];

const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const TIME_SLOTS = (() => {
    const out: string[] = [];
    for (let h = 6; h <= 22; h++) {
        out.push(`${String(h).padStart(2, '0')}:00`);
        if (h < 22) out.push(`${String(h).padStart(2, '0')}:30`);
    }
    return out;
})();

function formatDateYYYYMMDD(d: Date): string {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
}

function getCalendarDays(year: number, month: number): (number | null)[] {
    const first = new Date(year, month, 1);
    const last = new Date(year, month + 1, 0);
    const firstDayOfWeek = first.getDay();
    const daysInMonth = last.getDate();
    const out: (number | null)[] = [];
    for (let i = 0; i < firstDayOfWeek; i++) out.push(null);
    for (let d = 1; d <= daysInMonth; d++) out.push(d);
    while (out.length < 42) out.push(null);
    return out.slice(0, 42);
}

const modalProps = { animationInTiming: 350, animationOutTiming: 350, backdropTransitionOutTiming: 350 };

const Publish = () => {
    const { theme } = useTheme();
    const isRTL = useIsRTL();
    const styles = useRTLStyles(isRTL, theme);
    const { t } = useTranslation();
    const colors = Colors[theme ?? 'light'];

    const [from, setFrom] = useState('');
    const [to, setTo] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [seats, setSeats] = useState('1');
    const [price, setPrice] = useState(0);
    const [description, setDescription] = useState('');

    const [locationModalVisible, setLocationModalVisible] = useState(false);
    const [locationFieldType, setLocationFieldType] = useState<'from' | 'to' | null>(null);
    const [locationSearchQuery, setLocationSearchQuery] = useState('');
    const [dateModalVisible, setDateModalVisible] = useState(false);
    const [calendarViewDate, setCalendarViewDate] = useState(() => new Date());
    const [timeModalVisible, setTimeModalVisible] = useState(false);
    const [seatsModalVisible, setSeatsModalVisible] = useState(false);

    const iconColor = theme === 'dark' ? commonColors.gray300 : commonColors.gray400;

    const filteredLocations = useMemo(() => {
        if (!locationSearchQuery.trim()) return MOCK_LOCATIONS;
        const q = locationSearchQuery.trim().toLowerCase();
        return MOCK_LOCATIONS.filter((loc) => loc.toLowerCase().includes(q));
    }, [locationSearchQuery]);

    const openLocationModal = (field: 'from' | 'to') => {
        setLocationFieldType(field);
        setLocationSearchQuery('');
        setLocationModalVisible(true);
    };
    const closeLocationModal = () => {
        setLocationModalVisible(false);
        setLocationFieldType(null);
        setLocationSearchQuery('');
    };
    const onSelectLocation = (location: string) => {
        if (locationFieldType === 'from') setFrom(location);
        if (locationFieldType === 'to') setTo(location);
        closeLocationModal();
    };

    const openDateModal = () => {
        setCalendarViewDate(date ? (() => {
            const [y, m, d] = date.split('-').map(Number);
            return new Date(y, (m || 1) - 1, d || 1);
        })() : new Date());
        setDateModalVisible(true);
    };
    const closeDateModal = () => setDateModalVisible(false);
    const onSelectDate = (year: number, month: number, day: number) => {
        setDate(formatDateYYYYMMDD(new Date(year, month, day)));
        closeDateModal();
    };
    const handlePrevMonth = () => setCalendarViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1));
    const handleNextMonth = () => setCalendarViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1));

    const openTimeModal = () => setTimeModalVisible(true);
    const closeTimeModal = () => setTimeModalVisible(false);
    const onSelectTime = (slot: string) => {
        setTime(slot);
        closeTimeModal();
    };

    const openSeatsModal = () => setSeatsModalVisible(true);
    const closeSeatsModal = () => setSeatsModalVisible(false);
    const onSelectSeats = (value: string) => {
        setSeats(value);
        closeSeatsModal();
    };

    const calendarDays = useMemo(() => getCalendarDays(calendarViewDate.getFullYear(), calendarViewDate.getMonth()), [calendarViewDate]);
    const today = useMemo(() => new Date(), []);
    const selectedDateParts = date ? (() => {
        const [y, m, d] = date.split('-').map(Number);
        return { year: y, month: m - 1, day: d };
    })() : null;

    const resetForm = () => {
        setFrom('');
        setTo('');
        setDate('');
        setTime('');
        setSeats('1');
        setPrice(0);
        setDescription('');
    };
    const handleSubmit = () => {
        Alert.alert(t('SUCCESS'), t('RIDE_PUBLISHED_SUCCESS'));
        resetForm();
    };

    const fromCoord = from ? LOCATION_COORDINATES[from] : null;
    const toCoord = to ? LOCATION_COORDINATES[to] : null;
    const showMap = from && to && fromCoord && toCoord;
    const routeCoordinates = showMap ? [fromCoord, toCoord] : [];
    const mapRegion = useMemo(() => {
        if (!fromCoord || !toCoord) return null;
        const lat = (fromCoord.latitude + toCoord.latitude) / 2;
        const lng = (fromCoord.longitude + toCoord.longitude) / 2;
        const latDelta = Math.abs(fromCoord.latitude - toCoord.latitude) * 1.5 || 0.5;
        const lngDelta = Math.abs(fromCoord.longitude - toCoord.longitude) * 1.5 || 0.5;
        return { latitude: lat, longitude: lng, latitudeDelta: Math.max(latDelta, 0.1), longitudeDelta: Math.max(lngDelta, 0.1) };
    }, [fromCoord, toCoord]);

    const Section = ({ titleKey, children }: { titleKey: string; children: React.ReactNode }) => (
        <View style={styles.section}>
            <TextComp text={titleKey} style={styles.sectionTitle} />
            {children}
        </View>
    );

    return (
        <WrapperContainer style={styles.container}>
            <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <TextComp text="PUBLISH_RIDE" style={styles.title} />
                    <TextComp text="PUBLISH_SUBTITLE" style={styles.subtitle} />
                </View>

                <Section titleKey="ROUTE_DETAILS">
                    <TouchableOpacity style={styles.inputWrapper} onPress={() => openLocationModal('from')} activeOpacity={0.8}>
                        <MaterialCommunityIcons name="map-marker" size={20} color={commonColors.primary} style={styles.icon} />
                        <TextComp isDynamic text={from || t('DEPARTURE_LOCATION')} style={[styles.input, !from && { color: iconColor }]} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.inputWrapper} onPress={() => openLocationModal('to')} activeOpacity={0.8}>
                        <MaterialCommunityIcons name="map-marker" size={20} color={commonColors.success} style={styles.icon} />
                        <TextComp isDynamic text={to || t('ARRIVAL_LOCATION')} style={[styles.input, !to && { color: iconColor }]} />
                    </TouchableOpacity>

                    {/* {showMap && mapRegion && (
                        <View style={styles.mapContainer}>
                            <MapView style={styles.map} initialRegion={mapRegion}>
                                <Marker coordinate={fromCoord} title={from} pinColor={commonColors.primary} />
                                <Marker coordinate={toCoord} title={to} pinColor={commonColors.success} />
                                <Polyline coordinates={routeCoordinates} strokeColor={commonColors.primary} strokeWidth={3} />
                            </MapView>
                        </View>
                    )} */}
                </Section>

                <Section titleKey="DATE_AND_TIME">
                    <View style={styles.row}>
                        <TouchableOpacity style={[styles.inputWrapper, styles.inputWrapperHalf]} onPress={openDateModal} activeOpacity={0.8}>
                            <MaterialCommunityIcons name="calendar-outline" size={20} color={iconColor} style={styles.icon} />
                            <TextComp isDynamic text={date || t('DATE_PLACEHOLDER')} style={[styles.input, !date && { color: iconColor }]} />
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.inputWrapper, styles.inputWrapperHalf]} onPress={openTimeModal} activeOpacity={0.8}>
                            <MaterialCommunityIcons name="clock-outline" size={20} color={iconColor} style={styles.icon} />
                            <TextComp isDynamic text={time || t('TIME_PLACEHOLDER')} style={[styles.input, !time && { color: iconColor }]} />
                        </TouchableOpacity>
                    </View>
                </Section>

                <Section titleKey="RIDE_DETAILS">
                    <TouchableOpacity style={styles.inputWrapper} onPress={openSeatsModal} activeOpacity={0.8}>
                        <MaterialCommunityIcons name="account-group-outline" size={20} color={iconColor} style={styles.icon} />
                        <TextComp isDynamic text={seats === '1' ? t('SEAT_ONE') : t('SEATS_COUNT', { count: Number(seats) })} style={styles.input} />
                    </TouchableOpacity>

                    <View style={styles.priceStepperRow}>
                        <TouchableOpacity
                            style={styles.priceStepperBtn}
                            onPress={() => setPrice((p) => Math.max(0, p - 5))}
                            activeOpacity={0.8}
                        >
                            <MaterialCommunityIcons name="minus" size={24} color={colors.text} />
                        </TouchableOpacity>
                        <TextComp isDynamic text={`$${price}`} style={styles.priceValueText} />
                        <TouchableOpacity
                            style={styles.priceStepperBtn}
                            onPress={() => setPrice((p) => Math.min(999, p + 5))}
                            activeOpacity={0.8}
                        >
                            <MaterialCommunityIcons name="plus" size={24} color={colors.text} />
                        </TouchableOpacity>
                    </View>
                </Section>

                <Section titleKey="ADDITIONAL_INFO">
                    <TextInput
                        multiline
                        numberOfLines={4}
                        placeholder={t('DESCRIPTION_PLACEHOLDER')}
                        placeholderTextColor={iconColor}
                        value={description}
                        onChangeText={setDescription}
                        style={styles.textarea}
                    />
                </Section>

                <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} activeOpacity={0.8}>
                    <TextComp text="PUBLISH_RIDE_BUTTON" style={styles.submitText} />
                </TouchableOpacity>
            </ScrollView>

            {/* Location modal */}
            <ModalComp isVisible={locationModalVisible} onClose={closeLocationModal} containerStyle={styles.locationModalContainer} {...modalProps}>
                <View style={styles.modalHeader}>
                    <TextComp text={locationFieldType === 'from' ? 'DEPARTURE_LOCATION' : 'ARRIVAL_LOCATION'} style={styles.modalTitle} />
                    <TouchableOpacity onPress={closeLocationModal} style={styles.modalCloseButton} hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
                        <MaterialCommunityIcons name="close" size={24} color={colors.text} />
                    </TouchableOpacity>
                </View>
                <View style={styles.locationModalContent}>
                    <View style={styles.locationSearchWrapper}>
                        <MaterialCommunityIcons name="magnify" size={22} color={iconColor} style={styles.locationSearchIcon} />
                        <TextInput
                            placeholder={t('SEARCH_LOCATION_PLACEHOLDER')}
                            placeholderTextColor={iconColor}
                            value={locationSearchQuery}
                            onChangeText={setLocationSearchQuery}
                            style={styles.locationSearchInput}
                        />
                    </View>
                    <FlatList
                        data={filteredLocations}
                        keyExtractor={(item) => item}
                        style={styles.locationList}
                        keyboardShouldPersistTaps="handled"
                        renderItem={({ item }) => (
                            <TouchableOpacity style={styles.locationItem} onPress={() => onSelectLocation(item)} activeOpacity={0.7}>
                                <MaterialCommunityIcons name="map-marker-outline" size={20} color={commonColors.primary} style={styles.locationItemIcon} />
                                <TextComp isDynamic text={item} style={styles.locationItemText} />
                            </TouchableOpacity>
                        )}
                        ListEmptyComponent={
                            <View style={styles.locationEmpty}>
                                <TextComp isDynamic text={t('NO_LOCATIONS_FOUND')} style={styles.locationEmptyText} />
                            </View>
                        }
                    />
                </View>
            </ModalComp>

            {/* Date modal */}
            <ModalComp isVisible={dateModalVisible} onClose={closeDateModal} containerStyle={styles.locationModalContainer} {...modalProps}>
                <View style={styles.modalHeader}>
                    <TextComp text="SELECT_DATE" style={styles.modalTitle} />
                    <TouchableOpacity onPress={closeDateModal} style={styles.modalCloseButton} hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
                        <MaterialCommunityIcons name="close" size={24} color={colors.text} />
                    </TouchableOpacity>
                </View>
                <View style={styles.locationModalContent}>
                    <View style={styles.calendarHeader}>
                        <TouchableOpacity onPress={handlePrevMonth} style={styles.calendarNavButton} hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
                            <MaterialCommunityIcons name="chevron-left" size={28} color={colors.text} />
                        </TouchableOpacity>
                        <TextComp isDynamic text={`${MONTH_NAMES[calendarViewDate.getMonth()]} ${calendarViewDate.getFullYear()}`} style={styles.calendarMonthTitle} />
                        <TouchableOpacity onPress={handleNextMonth} style={styles.calendarNavButton} hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
                            <MaterialCommunityIcons name="chevron-right" size={28} color={colors.text} />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.weekdayRow}>
                        {WEEKDAY_LABELS.map((label) => (
                            <View key={label} style={styles.weekdayCell}>
                                <TextComp isDynamic text={label} style={styles.weekdayLabel} />
                            </View>
                        ))}
                    </View>
                    <View style={styles.calendarGrid}>
                        {[0, 1, 2, 3, 4, 5].map((rowIndex) => (
                            <View key={rowIndex} style={styles.calendarRow}>
                                {calendarDays.slice(rowIndex * 7, rowIndex * 7 + 7).map((dayNum, colIndex) => {
                                    const index = rowIndex * 7 + colIndex;
                                    const isCurrentMonth = dayNum !== null;
                                    const year = calendarViewDate.getFullYear();
                                    const month = calendarViewDate.getMonth();
                                    const isToday = isCurrentMonth && today.getFullYear() === year && today.getMonth() === month && today.getDate() === dayNum;
                                    const isSelected = selectedDateParts && selectedDateParts.year === year && selectedDateParts.month === month && selectedDateParts.day === dayNum;
                                    return (
                                        <TouchableOpacity
                                            key={index}
                                            style={[
                                                styles.calendarDayCell,
                                                !isCurrentMonth && styles.calendarDayCellMuted,
                                                isToday && styles.calendarDayCellToday,
                                                isSelected && styles.calendarDayCellSelected,
                                            ]}
                                            onPress={() => isCurrentMonth && dayNum !== null && onSelectDate(year, month, dayNum)}
                                            disabled={!isCurrentMonth}
                                            activeOpacity={0.7}
                                        >
                                            <TextComp
                                                isDynamic
                                                text={dayNum !== null ? String(dayNum) : ''}
                                                style={[
                                                    styles.calendarDayText,
                                                    !isCurrentMonth && styles.calendarDayTextMuted,
                                                    isSelected && styles.calendarDayTextSelected,
                                                ]}
                                            />
                                        </TouchableOpacity>
                                    );
                                })}
                            </View>
                        ))}
                    </View>
                </View>
            </ModalComp>

            {/* Time modal */}
            <ModalComp isVisible={timeModalVisible} onClose={closeTimeModal} containerStyle={styles.locationModalContainer} {...modalProps}>
                <View style={styles.modalHeader}>
                    <TextComp text="SELECT_TIME" style={styles.modalTitle} />
                    <TouchableOpacity onPress={closeTimeModal} style={styles.modalCloseButton} hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
                        <MaterialCommunityIcons name="close" size={24} color={colors.text} />
                    </TouchableOpacity>
                </View>
                <View style={styles.locationModalContent}>
                    <FlatList
                        data={TIME_SLOTS}
                        keyExtractor={(item) => item}
                        style={styles.locationList}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                style={[styles.locationItem, time === item && styles.passengerItemSelected]}
                                onPress={() => onSelectTime(item)}
                                activeOpacity={0.7}
                            >
                                <MaterialCommunityIcons name="clock-outline" size={20} color={time === item ? commonColors.primary : iconColor} style={styles.locationItemIcon} />
                                <TextComp isDynamic text={item} style={[styles.locationItemText, time === item && styles.passengerItemTextSelected]} />
                            </TouchableOpacity>
                        )}
                    />
                </View>
            </ModalComp>

            {/* Seats modal */}
            <ModalComp isVisible={seatsModalVisible} onClose={closeSeatsModal} containerStyle={styles.locationModalContainer} {...modalProps}>
                <View style={styles.modalHeader}>
                    <TextComp text="SELECT_SEATS" style={styles.modalTitle} />
                    <TouchableOpacity onPress={closeSeatsModal} style={styles.modalCloseButton} hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
                        <MaterialCommunityIcons name="close" size={24} color={colors.text} />
                    </TouchableOpacity>
                </View>
                <View style={styles.locationModalContent}>
                    <FlatList
                        data={SEAT_OPTIONS}
                        keyExtractor={(item) => item}
                        style={styles.locationList}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                style={[styles.locationItem, seats === item && styles.passengerItemSelected]}
                                onPress={() => onSelectSeats(item)}
                                activeOpacity={0.7}
                            >
                                <MaterialCommunityIcons
                                    name="account-group-outline"
                                    size={20}
                                    color={seats === item ? commonColors.primary : iconColor}
                                    style={styles.locationItemIcon}
                                />
                                <TextComp
                                    isDynamic
                                    text={item === '1' ? t('SEAT_ONE') : t('SEATS_COUNT', { count: Number(item) })}
                                    style={[styles.locationItemText, seats === item && styles.passengerItemTextSelected]}
                                />
                            </TouchableOpacity>
                        )}
                    />
                </View>
            </ModalComp>
        </WrapperContainer>
    );
};

export default Publish;
