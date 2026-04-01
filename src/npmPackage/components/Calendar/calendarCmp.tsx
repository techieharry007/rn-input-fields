import { View, TouchableOpacity } from 'react-native'
import React, { useMemo, useState } from 'react'
import ModalComp from '../CommonModal/modalComponent';
import useRTLStyles from './styles';
import { Colors } from '@/styles/colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import TextComp from '@/components/TextComp';

type CalendarProps={
  dateModalVisible:boolean;
  closeDateModal:()=>void;
  theme:'light'|'dark'
}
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
const CalendarCmp:React.FC<CalendarProps> = ({dateModalVisible,closeDateModal,theme='light'}) => {
  const [calendarViewDate, setCalendarViewDate] = useState(() => new Date());
  const [date, setDate] = useState("");

  
  const styles=useRTLStyles(false,theme)
  const colors = Colors[theme ?? 'light'];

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


  return (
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
  )
}

export default React.memo(CalendarCmp)


