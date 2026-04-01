import { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { Colors, commonColors, ThemeType } from '@/styles/colors';
import fontFamily from '@/styles/fontFamily';
import { moderateScale, verticalScale } from '@/styles/scaling';

const useRTLStyles = (isRTL: boolean, theme: ThemeType) => {
    const colors = Colors[theme ?? 'light'];

    return useMemo(
        () =>
            StyleSheet.create({
                container: {
                    flex: 1,
                    backgroundColor: colors.background,
                },
                header: {
                    backgroundColor: colors.surface,
                    borderBottomWidth: 1,
                    borderColor: colors.inputBorder,
                },
                title: {
                    fontSize: moderateScale(22),
                    fontFamily: fontFamily.bold,
                    color: colors.text,
                    padding: moderateScale(16),
                    textAlign: isRTL ? 'right' : 'left',
                },
                tabs: {
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                    borderTopWidth: 1,
                    borderColor: colors.inputBorder,
                },
                tab: {
                    flex: 1,
                    paddingVertical: verticalScale(12),
                    alignItems: 'center',
                },
                activeTab: {
                    borderBottomWidth: 2,
                    borderColor: commonColors.primary,
                },
                tabText: {
                    fontSize: moderateScale(14),
                    fontFamily: fontFamily.regular,
                    color: colors.textSecondary,
                },
                activeTabText: {
                    fontFamily: fontFamily.medium,
                    color: commonColors.primary,
                },
                content: {
                    padding: moderateScale(16),
                    paddingBottom: verticalScale(40),
                },
                empty: {
                    alignItems: 'center',
                    paddingVertical: verticalScale(80),
                },
                emptyText: {
                    fontSize: moderateScale(14),
                    fontFamily: fontFamily.regular,
                    color: colors.textSecondary,
                    marginTop: verticalScale(12),
                    textAlign: 'center',
                },
                card: {
                    backgroundColor: colors.surface,
                    borderRadius: moderateScale(16),
                    marginBottom: moderateScale(16),
                    borderWidth: 1,
                    borderColor: colors.inputBorder,
                    overflow: 'hidden',
                },
                badgeWrapper: {
                    padding: moderateScale(12),
                },
                badge: {
                    fontSize: moderateScale(12),
                    fontFamily: fontFamily.medium,
                    paddingHorizontal: moderateScale(10),
                    paddingVertical: verticalScale(4),
                    borderRadius: moderateScale(20),
                    alignSelf: isRTL ? 'flex-end' : 'flex-start',
                },
                badgeDriver: {
                    backgroundColor: colors.inputBackground,
                    color: commonColors.primary,
                },
                badgePassenger: {
                    backgroundColor: colors.inputBackground,
                    color: commonColors.success,
                },
                route: {
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                    padding: moderateScale(12),
                },
                routeDotCol: {
                    alignItems: 'center',
                    marginRight: isRTL ? 0 : moderateScale(12),
                    marginLeft: isRTL ? moderateScale(12) : 0,
                },
                dotBlue: {
                    width: moderateScale(8),
                    height: moderateScale(8),
                    borderRadius: moderateScale(4),
                    backgroundColor: commonColors.primary,
                },
                routeLine: {
                    width: 2,
                    height: verticalScale(24),
                    backgroundColor: colors.inputBorder,
                },
                dotGreen: {
                    width: moderateScale(8),
                    height: moderateScale(8),
                    borderRadius: moderateScale(4),
                    backgroundColor: commonColors.success,
                },
                routeText: {
                    flex: 1,
                    justifyContent: 'space-between',
                },
                routeFromTo: {
                    fontSize: moderateScale(14),
                    fontFamily: fontFamily.regular,
                    color: colors.text,
                    textAlign: isRTL ? 'right' : 'left',
                },
                meta: {
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                    gap: moderateScale(16),
                    padding: moderateScale(12),
                    borderTopWidth: 1,
                    borderColor: colors.inputBorder,
                },
                metaItem: {
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                    alignItems: 'center',
                    gap: moderateScale(4),
                },
                metaText: {
                    fontSize: moderateScale(14),
                    fontFamily: fontFamily.regular,
                    color: colors.text,
                },
                info: {
                    backgroundColor: colors.background,
                    padding: moderateScale(12),
                },
                row: {
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                    alignItems: 'center',
                    gap: moderateScale(8),
                },
                rowBetween: {
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                },
                avatar: {
                    width: moderateScale(40),
                    height: moderateScale(40),
                    borderRadius: moderateScale(20),
                },
                driverInfo: {
                    flex: 1,
                },
                driverName: {
                    fontSize: moderateScale(14),
                    fontFamily: fontFamily.medium,
                    color: colors.text,
                    textAlign: isRTL ? 'right' : 'left',
                },
                rating: {
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                    alignItems: 'center',
                    gap: moderateScale(4),
                    marginTop: verticalScale(2),
                },
                ratingText: {
                    fontSize: moderateScale(12),
                    fontFamily: fontFamily.regular,
                    color: colors.textSecondary,
                },
                priceBlock: {
                    alignItems: isRTL ? 'flex-start' : 'flex-end',
                },
                price: {
                    fontSize: moderateScale(18),
                    fontFamily: fontFamily.semiBold,
                    color: colors.text,
                },
                small: {
                    fontSize: moderateScale(12),
                    fontFamily: fontFamily.regular,
                    color: colors.textSecondary,
                    marginTop: verticalScale(2),
                    textAlign: isRTL ? 'right' : 'left',
                },
                actions: {
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                    gap: moderateScale(8),
                    padding: moderateScale(12),
                    borderTopWidth: 1,
                    borderColor: colors.inputBorder,
                },
                outlineBtn: {
                    flex: 1,
                    paddingVertical: verticalScale(10),
                    borderRadius: moderateScale(8),
                    borderWidth: 1,
                    borderColor: colors.inputBorder,
                    alignItems: 'center',
                },
                outlineBtnText: {
                    fontSize: moderateScale(14),
                    fontFamily: fontFamily.medium,
                    color: colors.text,
                },
                dangerBtn: {
                    flex: 1,
                    paddingVertical: verticalScale(10),
                    borderRadius: moderateScale(8),
                    borderWidth: 1,
                    borderColor: commonColors.error,
                    alignItems: 'center',
                },
                dangerBtnText: {
                    fontSize: moderateScale(14),
                    fontFamily: fontFamily.medium,
                    color: commonColors.error,
                },
            }),
        [isRTL, theme, colors]
    );
};

export default useRTLStyles;
