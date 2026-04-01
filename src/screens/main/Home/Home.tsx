/**
 * Home screen component – ride search and popular routes
 *
 * @component
 */
import React, { useState, useMemo } from "react";
import {
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Switch,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import TextComp from "@/components/TextComp";
import WrapperContainer from "@/components/WrapperContainer";
import TextInputComp from "@/components/TextInputComp";
import ModalComp from "@/components/ModalComp";

import { useTheme } from "@/context/ThemeContext";
import useIsRTL from "@/hooks/useIsRTL";

import { commonColors, Colors } from "@/styles/colors";

import useRTLStyles from "./styles";
import InputWrapper from "@/npmPackage/InputElement/inputWrapper";

const POPULAR_ROUTES = [
  { from: "New York", to: "Boston", price: "$25" },
  { from: "Los Angeles", to: "San Francisco", price: "$35" },
  { from: "Chicago", to: "Detroit", price: "$20" },
];

const MOCK_LOCATIONS = [
  "New York",
  "Boston",
  "Los Angeles",
  "San Francisco",
  "Chicago",
  "Detroit",
  "Philadelphia",
  "Houston",
  "Phoenix",
  "San Antonio",
  "San Diego",
  "Dallas",
  "Austin",
  "Seattle",
  "Denver",
  "Washington DC",
  "Miami",
  "Atlanta",
  "Las Vegas",
  "Portland",
  "Minneapolis",
];

const PASSENGER_OPTIONS = ["1", "2", "3", "4"];

const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function formatDateYYYYMMDD(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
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

const Home = () => {
  const { theme, toggleTheme } = useTheme();
  const isRTL = useIsRTL();
  const styles = useRTLStyles(isRTL, theme);
  const { t } = useTranslation();
  const navigation = useNavigation();

  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState("1");
  const [locationModalVisible, setLocationModalVisible] = useState(false);
  const [locationFieldType, setLocationFieldType] = useState<
    "pickup" | "dropoff" | null
  >(null);
  const [locationSearchQuery, setLocationSearchQuery] = useState("");
  const [passengersModalVisible, setPassengersModalVisible] = useState(false);
  const [dateModalVisible, setDateModalVisible] = useState(false);
  const [calendarViewDate, setCalendarViewDate] = useState(() => new Date());
  const [searchLoading, setSearchLoading] = useState(false);

  const filteredLocations = useMemo(() => {
    if (!locationSearchQuery.trim()) return MOCK_LOCATIONS;
    const q = locationSearchQuery.trim().toLowerCase();
    return MOCK_LOCATIONS.filter((loc) => loc.toLowerCase().includes(q));
  }, [locationSearchQuery]);

  const openLocationModal = (field: "pickup" | "dropoff") => {
    setLocationFieldType(field);
    setLocationSearchQuery("");
    setLocationModalVisible(true);
  };

  const closeLocationModal = () => {
    setLocationModalVisible(false);
    setLocationFieldType(null);
    setLocationSearchQuery("");
  };

  const onSelectLocation = (location: string) => {
    if (locationFieldType === "pickup") setPickup(location);
    if (locationFieldType === "dropoff") setDropoff(location);
    closeLocationModal();
  };

  const openPassengersModal = () => setPassengersModalVisible(true);
  const closePassengersModal = () => setPassengersModalVisible(false);
  const onSelectPassengers = (value: string) => {
    setPassengers(value);
    closePassengersModal();
  };

  const openDateModal = () => {
    setCalendarViewDate(
      date
        ? (() => {
            const [y, m, d] = date.split("-").map(Number);
            return new Date(y, (m || 1) - 1, d || 1);
          })()
        : new Date(),
    );
    setDateModalVisible(true);
  };
  const closeDateModal = () => setDateModalVisible(false);
  const onSelectDate = (year: number, month: number, day: number) => {
    const d = new Date(year, month, day);
    setDate(formatDateYYYYMMDD(d));
    closeDateModal();
  };

  const handlePrevMonth = () =>
    setCalendarViewDate(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1),
    );
  const handleNextMonth = () =>
    setCalendarViewDate(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1),
    );

  const calendarDays = useMemo(
    () =>
      getCalendarDays(
        calendarViewDate.getFullYear(),
        calendarViewDate.getMonth(),
      ),
    [calendarViewDate],
  );
  const today = useMemo(() => new Date(), []);
  const selectedDateParts = date
    ? (() => {
        const [y, m, d] = date.split("-").map(Number);
        return { year: y, month: m - 1, day: d };
      })()
    : null;

  const handleSearch = async () => {
    if (!pickup || !dropoff || searchLoading) return;
    setSearchLoading(true);
    try {
      // API call – replace with your actual search endpoint
      await new Promise<void>((resolve, reject) => {
        fetch("https://jsonplaceholder.typicode.com/posts/1", { method: "GET" })
          .then(() => resolve())
          .catch(reject);
      });
      navigation.navigate("Search" as never);
    } finally {
      setSearchLoading(false);
    }
  };

  const isSearchDisabled = searchLoading || !pickup || !dropoff;

  const iconColorSecondary =
    theme === "dark" ? commonColors.gray300 : commonColors.gray400;
  const colors = Colors[theme ?? "light"];
  return <InputWrapper/>
  return (
    <WrapperContainer style={styles.container}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.headerTextWrapper}>
            <TextComp text="WHERE_ARE_YOU_GOING" style={styles.headerTitle} />
            <TextComp
              text="FIND_RIDE_TRAVEL_TOGETHER"
              style={styles.headerSubtitle}
            />
          </View>
          <Switch
            value={theme === "dark"}
            onValueChange={toggleTheme}
            trackColor={{
              false: commonColors.gray200,
              true: commonColors.gray500,
            }}
            thumbColor={commonColors.white}
            style={styles.themeSwitch}
          />
        </View>

        <View style={styles.cardWrapper}>
          <View style={styles.card}>
            <TouchableOpacity
              style={styles.inputWrapper}
              onPress={() => openLocationModal("pickup")}
              activeOpacity={0.8}
            >
              <MaterialCommunityIcons
                name="map-marker"
                size={20}
                color={commonColors.primary}
                style={styles.icon}
              />
              <TextInputComp
                placeholder="PICKUP_LOCATION"
                value={pickup}
                editable={false}
                inputStyle={styles.input}
                containerStyle={{
                  flex: 1,
                  marginBottom: 0,
                  borderWidth: 0,
                  backgroundColor: "transparent",
                }}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.inputWrapper}
              onPress={() => openLocationModal("dropoff")}
              activeOpacity={0.8}
            >
              <MaterialCommunityIcons
                name="map-marker"
                size={20}
                color={commonColors.success}
                style={styles.icon}
              />
              <TextInputComp
                placeholder="DROPOFF_LOCATION"
                value={dropoff}
                editable={false}
                inputStyle={styles.input}
                containerStyle={{
                  flex: 1,
                  marginBottom: 0,
                  borderWidth: 0,
                  backgroundColor: "transparent",
                }}
              />
            </TouchableOpacity>

            <View style={styles.row}>
              <TouchableOpacity
                style={styles.halfInputWrapper}
                onPress={openDateModal}
                activeOpacity={0.8}
              >
                <MaterialCommunityIcons
                  name="calendar"
                  size={20}
                  color={iconColorSecondary}
                  style={styles.icon}
                />
                <TextInput
                  placeholder={t("DATE_PLACEHOLDER")}
                  value={date}
                  editable={false}
                  style={styles.input}
                  placeholderTextColor={
                    theme === "dark"
                      ? commonColors.gray300
                      : commonColors.gray400
                  }
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.halfPickerWrapper}
                onPress={openPassengersModal}
                activeOpacity={0.8}
              >
                <MaterialCommunityIcons
                  name="account-group"
                  size={20}
                  color={iconColorSecondary}
                  style={styles.icon}
                />
                <TextComp isDynamic text={passengers} style={styles.picker} />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[
                styles.searchButton,
                isSearchDisabled && styles.searchButtonDisabled,
              ]}
              onPress={handleSearch}
              activeOpacity={0.8}
              disabled={isSearchDisabled}
            >
              {searchLoading ? (
                <ActivityIndicator
                  size="small"
                  color={commonColors.white}
                  style={styles.searchButtonLoader}
                />
              ) : null}
              <TextComp text="SEARCH" style={styles.searchText} />
              {!searchLoading ? (
                <MaterialCommunityIcons
                  name="arrow-right"
                  size={20}
                  color={commonColors.white}
                />
              ) : null}
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.routesSection}>
          <TextComp text="POPULAR_ROUTES" style={styles.routesTitle} />

          {POPULAR_ROUTES.map((route, idx) => (
            <TouchableOpacity
              key={idx}
              style={styles.routeCard}
              onPress={() => {
                setPickup(route.from);
                setDropoff(route.to);
              }}
              activeOpacity={0.8}
            >
              <View style={styles.routeText}>
                <TextComp isDynamic text={route.from} />
                <MaterialCommunityIcons
                  name="arrow-right"
                  size={14}
                  color={iconColorSecondary}
                />
                <TextComp isDynamic text={route.to} />
              </View>
              <TextComp
                isDynamic
                text={route.price}
                style={styles.routePrice}
              />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <ModalComp
        isVisible={locationModalVisible}
        onClose={closeLocationModal}
        containerStyle={styles.locationModalContainer}
        animationInTiming={200}
        animationOutTiming={200}
        backdropTransitionOutTiming={200}
      >
        <View style={styles.modalHeader}>
          <TextComp
            text={
              locationFieldType === "pickup"
                ? "PICKUP_LOCATION"
                : "DROPOFF_LOCATION"
            }
            style={styles.modalTitle}
          />
          <TouchableOpacity
            onPress={closeLocationModal}
            style={styles.modalCloseButton}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          >
            <MaterialCommunityIcons
              name="close"
              size={24}
              color={colors.text}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.locationModalContent}>
          <View style={styles.locationSearchWrapper}>
            <MaterialCommunityIcons
              name="magnify"
              size={22}
              color={iconColorSecondary}
              style={styles.locationSearchIcon}
            />
            <TextInput
              placeholder={t("SEARCH_LOCATION_PLACEHOLDER")}
              placeholderTextColor={
                theme === "dark" ? commonColors.gray300 : commonColors.gray400
              }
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
              <TouchableOpacity
                style={styles.locationItem}
                onPress={() => onSelectLocation(item)}
                activeOpacity={0.7}
              >
                <MaterialCommunityIcons
                  name="map-marker-outline"
                  size={20}
                  color={commonColors.primary}
                  style={styles.locationItemIcon}
                />
                <TextComp
                  isDynamic
                  text={item}
                  style={styles.locationItemText}
                />
              </TouchableOpacity>
            )}
            ListEmptyComponent={
              <View style={styles.locationEmpty}>
                <TextComp
                  isDynamic
                  text={t("NO_LOCATIONS_FOUND")}
                  style={styles.locationEmptyText}
                />
              </View>
            }
          />
        </View>
      </ModalComp>

      <ModalComp
        isVisible={passengersModalVisible}
        onClose={closePassengersModal}
        containerStyle={styles.locationModalContainer}
        animationInTiming={350}
        animationOutTiming={350}
        backdropTransitionOutTiming={350}
      >
        <View style={styles.modalHeader}>
          <TextComp text="SELECT_PASSENGERS" style={styles.modalTitle} />
          <TouchableOpacity
            onPress={closePassengersModal}
            style={styles.modalCloseButton}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          >
            <MaterialCommunityIcons
              name="close"
              size={24}
              color={colors.text}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.locationModalContent}>
          <FlatList
            data={PASSENGER_OPTIONS}
            keyExtractor={(item) => item}
            style={styles.locationList}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.locationItem,
                  passengers === item && styles.passengerItemSelected,
                ]}
                onPress={() => onSelectPassengers(item)}
                activeOpacity={0.7}
              >
                <MaterialCommunityIcons
                  name="account-group-outline"
                  size={20}
                  color={
                    passengers === item
                      ? commonColors.primary
                      : iconColorSecondary
                  }
                  style={styles.locationItemIcon}
                />
                <TextComp
                  isDynamic
                  text={
                    item === "1"
                      ? t("PASSENGER_ONE")
                      : t("PASSENGERS_COUNT", { count: Number(item) })
                  }
                  style={[
                    styles.locationItemText,
                    passengers === item && styles.passengerItemTextSelected,
                  ]}
                />
              </TouchableOpacity>
            )}
          />
        </View>
      </ModalComp>

      <ModalComp
        isVisible={dateModalVisible}
        onClose={closeDateModal}
        containerStyle={styles.locationModalContainer}
        animationInTiming={350}
        animationOutTiming={350}
        backdropTransitionOutTiming={350}
      >
        <View style={styles.modalHeader}>
          <TextComp text="SELECT_DATE" style={styles.modalTitle} />
          <TouchableOpacity
            onPress={closeDateModal}
            style={styles.modalCloseButton}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          >
            <MaterialCommunityIcons
              name="close"
              size={24}
              color={colors.text}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.locationModalContent}>
          <View style={styles.calendarHeader}>
            <TouchableOpacity
              onPress={handlePrevMonth}
              style={styles.calendarNavButton}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            >
              <MaterialCommunityIcons
                name="chevron-left"
                size={28}
                color={colors.text}
              />
            </TouchableOpacity>
            <TextComp
              isDynamic
              text={`${MONTH_NAMES[calendarViewDate.getMonth()]} ${calendarViewDate.getFullYear()}`}
              style={styles.calendarMonthTitle}
            />
            <TouchableOpacity
              onPress={handleNextMonth}
              style={styles.calendarNavButton}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            >
              <MaterialCommunityIcons
                name="chevron-right"
                size={28}
                color={colors.text}
              />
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
                {calendarDays
                  .slice(rowIndex * 7, rowIndex * 7 + 7)
                  .map((dayNum, colIndex) => {
                    const index = rowIndex * 7 + colIndex;
                    const isCurrentMonth = dayNum !== null;
                    const year = calendarViewDate.getFullYear();
                    const month = calendarViewDate.getMonth();
                    const isToday =
                      isCurrentMonth &&
                      today.getFullYear() === year &&
                      today.getMonth() === month &&
                      today.getDate() === dayNum;
                    const isSelected =
                      selectedDateParts &&
                      selectedDateParts.year === year &&
                      selectedDateParts.month === month &&
                      selectedDateParts.day === dayNum;
                    return (
                      <TouchableOpacity
                        key={index}
                        style={[
                          styles.calendarDayCell,
                          !isCurrentMonth && styles.calendarDayCellMuted,
                          isToday && styles.calendarDayCellToday,
                          isSelected && styles.calendarDayCellSelected,
                        ]}
                        onPress={() =>
                          isCurrentMonth &&
                          dayNum !== null &&
                          onSelectDate(year, month, dayNum)
                        }
                        disabled={!isCurrentMonth}
                        activeOpacity={0.7}
                      >
                        <TextComp
                          isDynamic
                          text={dayNum !== null ? String(dayNum) : ""}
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
    </WrapperContainer>
  );
};

export default Home;
