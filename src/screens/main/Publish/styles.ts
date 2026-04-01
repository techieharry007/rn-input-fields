import { useMemo } from 'react';
import { StyleSheet, Dimensions } from 'react-native';
import { Colors, commonColors, ThemeType } from '@/styles/colors';
import fontFamily from '@/styles/fontFamily';
import { moderateScale, verticalScale } from '@/styles/scaling';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const useRTLStyles = (isRTL: boolean, theme: ThemeType) => {
    const colors = Colors[theme ?? 'light'];

    return useMemo(
        () =>
            StyleSheet.create({
                container: {
                    flex: 1,
                    backgroundColor: colors.background,
                },
                content: {
                    padding: moderateScale(16),
                    paddingBottom: verticalScale(40),
                },
                header: {
                    marginBottom: verticalScale(24),
                },
                title: {
                    fontSize: moderateScale(22),
                    fontFamily: fontFamily.bold,
                    color: colors.text,
                    textAlign: isRTL ? 'right' : 'left',
                },
                subtitle: {
                    fontSize: moderateScale(14),
                    fontFamily: fontFamily.regular,
                    color: colors.textSecondary,
                    marginTop: verticalScale(4),
                    textAlign: isRTL ? 'right' : 'left',
                },
                section: {
                    marginBottom: verticalScale(20),
                },
                sectionTitle: {
                    fontSize: moderateScale(16),
                    fontFamily: fontFamily.semiBold,
                    color: colors.text,
                    marginBottom: verticalScale(12),
                    textAlign: isRTL ? 'right' : 'left',
                },
                inputWrapper: {
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                    alignItems: 'center',
                    backgroundColor: colors.inputBackground,
                    borderWidth: 1,
                    borderColor: colors.inputBorder,
                    borderRadius: moderateScale(8),
                    paddingHorizontal: moderateScale(12),
                    marginBottom: moderateScale(12),
                },
                inputWrapperHalf: {
                    flex: 1,
                },
                icon: {
                    marginRight: isRTL ? 0 : moderateScale(8),
                    marginLeft: isRTL ? moderateScale(8) : 0,
                },
                input: {
                    flex: 1,
                    fontSize: moderateScale(14),
                    fontFamily: fontFamily.regular,
                    color: colors.text,
                    paddingVertical: verticalScale(12),
                    textAlign: isRTL ? 'right' : 'left',
                },
                row: {
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                    gap: moderateScale(12),
                    marginBottom: moderateScale(12),
                },
                halfWrapper: {
                    flex: 1,
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                    alignItems: 'center',
                    backgroundColor: colors.inputBackground,
                    borderWidth: 1,
                    borderColor: colors.inputBorder,
                    borderRadius: moderateScale(8),
                    paddingHorizontal: moderateScale(12),
                },
                picker: {
                    flex: 1,
                    fontSize: moderateScale(14),
                    fontFamily: fontFamily.regular,
                    color: colors.text,
                },
                textarea: {
                    backgroundColor: colors.inputBackground,
                    borderWidth: 1,
                    borderColor: colors.inputBorder,
                    borderRadius: moderateScale(8),
                    padding: moderateScale(12),
                    fontSize: moderateScale(14),
                    fontFamily: fontFamily.regular,
                    color: colors.text,
                    textAlignVertical: 'top',
                    minHeight: verticalScale(100),
                    textAlign: isRTL ? 'right' : 'left',
                },
                submitBtn: {
                    backgroundColor: commonColors.primary,
                    borderRadius: moderateScale(8),
                    paddingVertical: verticalScale(14),
                    alignItems: 'center',
                    marginTop: verticalScale(8),
                },
                submitText: {
                    fontSize: moderateScale(16),
                    fontFamily: fontFamily.bold,
                    color: commonColors.white,
                },
                // Modals (full-screen bottom sheet)
                locationModalContainer: {
                    height: SCREEN_HEIGHT,
                    flex: 1,
                },
                modalHeader: {
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: verticalScale(12),
                },
                modalTitle: {
                    flex: 1,
                    fontSize: moderateScale(18),
                    fontFamily: fontFamily.bold,
                    color: colors.text,
                    textAlign: isRTL ? 'right' : 'left',
                },
                modalCloseButton: { padding: moderateScale(8) },
                locationModalContent: { flex: 1 },
                locationSearchWrapper: {
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                    alignItems: 'center',
                    backgroundColor: colors.inputBackground,
                    borderWidth: 1,
                    borderColor: colors.inputBorder,
                    borderRadius: moderateScale(8),
                    paddingHorizontal: moderateScale(12),
                    marginBottom: verticalScale(12),
                },
                locationSearchIcon: {
                    marginRight: isRTL ? 0 : moderateScale(8),
                    marginLeft: isRTL ? moderateScale(8) : 0,
                },
                locationSearchInput: {
                    flex: 1,
                    fontSize: moderateScale(14),
                    fontFamily: fontFamily.regular,
                    color: colors.text,
                    paddingVertical: verticalScale(12),
                    textAlign: isRTL ? 'right' : 'left',
                },
                locationList: { flex: 1 },
                locationItem: {
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                    alignItems: 'center',
                    paddingVertical: moderateScale(12),
                    paddingHorizontal: moderateScale(4),
                    borderBottomWidth: 1,
                    borderBottomColor: colors.inputBorder,
                },
                locationItemIcon: {
                    marginRight: isRTL ? 0 : moderateScale(10),
                    marginLeft: isRTL ? moderateScale(10) : 0,
                },
                locationItemText: {
                    fontSize: moderateScale(15),
                    fontFamily: fontFamily.regular,
                    color: colors.text,
                    flex: 1,
                },
                locationEmpty: { paddingVertical: verticalScale(24), alignItems: 'center' },
                locationEmptyText: {
                    fontSize: moderateScale(14),
                    fontFamily: fontFamily.regular,
                    color: colors.textSecondary,
                },
                passengerItemSelected: {
                    backgroundColor: colors.inputBackground,
                    borderLeftWidth: 3,
                    borderLeftColor: commonColors.primary,
                    marginLeft: isRTL ? 0 : moderateScale(4),
                    marginRight: isRTL ? moderateScale(4) : 0,
                },
                passengerItemTextSelected: { fontFamily: fontFamily.bold, color: commonColors.primary },
                calendarHeader: {
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: verticalScale(16),
                },
                calendarNavButton: { padding: moderateScale(8) },
                calendarMonthTitle: {
                    fontSize: moderateScale(18),
                    fontFamily: fontFamily.bold,
                    color: colors.text,
                },
                weekdayRow: { flexDirection: isRTL ? 'row-reverse' : 'row', marginBottom: verticalScale(8) },
                weekdayCell: { flex: 1, alignItems: 'center' },
                weekdayLabel: {
                    fontSize: moderateScale(12),
                    fontFamily: fontFamily.regular,
                    color: colors.textSecondary,
                },
                calendarGrid: { flex: 1 },
                calendarRow: {
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                    marginBottom: verticalScale(6),
                },
                calendarDayCell: {
                    flex: 1,
                    aspectRatio: 1,
                    maxHeight: 44,
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: moderateScale(8),
                    marginHorizontal: 2,
                },
                calendarDayCellMuted: { opacity: 0.35 },
                calendarDayCellToday: { borderWidth: 1, borderColor: commonColors.primary },
                calendarDayCellSelected: { backgroundColor: commonColors.primary },
                calendarDayText: {
                    fontSize: moderateScale(15),
                    fontFamily: fontFamily.regular,
                    color: colors.text,
                },
                calendarDayTextMuted: { color: colors.textSecondary },
                calendarDayTextSelected: { fontFamily: fontFamily.bold, color: commonColors.white },
                // Price stepper: minus (left), value, plus (right)
                priceStepperRow: {
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                    alignItems: 'center',
                    backgroundColor: colors.inputBackground,
                    borderWidth: 1,
                    borderColor: colors.inputBorder,
                    borderRadius: moderateScale(8),
                    paddingHorizontal: moderateScale(12),
                    marginBottom: moderateScale(12),
                },
                priceStepperBtn: {
                    width: moderateScale(40),
                    height: moderateScale(40),
                    borderRadius: moderateScale(20),
                    backgroundColor: colors.inputBorder,
                    justifyContent: 'center',
                    alignItems: 'center',
                },
                priceValueText: {
                    flex: 1,
                    fontSize: moderateScale(18),
                    fontFamily: fontFamily.semiBold,
                    color: colors.text,
                    textAlign: 'center',
                },
                // Map (shown when from & to are set)
                mapContainer: {
                    height: verticalScale(200),
                    borderRadius: moderateScale(12),
                    overflow: 'hidden',
                    marginBottom: verticalScale(16),
                    borderWidth: 1,
                    borderColor: colors.inputBorder,
                },
                map: {
                    width: '100%',
                    height: '100%',
                },
            }),
        [isRTL, theme, colors]
    );
};

export default useRTLStyles;
