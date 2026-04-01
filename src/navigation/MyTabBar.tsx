import TextComp from '@/components/TextComp';
import { useTheme } from '@/context/ThemeContext';
import useIsRTL from '@/hooks/useIsRTL';
import { Colors, commonColors, ThemeType } from '@/styles/colors';
import { moderateScale } from '@/styles/scaling';
import React, { useMemo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';


// create a component
const MyTabBar = ({ state, descriptors, navigation }) => {
    const isRTL = useIsRTL();
    const { theme } = useTheme();
    const styles = useRTLStyles(isRTL, theme);
    const colors = Colors[theme];
    return (
        <View style={styles.wrapper}>
            <View style={styles.container}>
                {state?.routes.map((route, index) => {
                const { options } = descriptors[route.key];
                const isFocused = state.index === index;

                const onPress = () => {
                    const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });

                    if (!isFocused && !event.defaultPrevented) {
                        navigation.navigate(route.name);
                    }
                };

                const onLongPress = () => {
                    navigation.emit({ type: 'tabLongPress', target: route.key });
                };

                const icon = options.tabBarIcon
                    ? options.tabBarIcon({
                        focused: isFocused,
                    })
                    : null;
                return (
                    <TouchableOpacity
                        key={index}
                        accessibilityRole="button"
                        accessibilityState={isFocused ? { selected: true } : {}}
                        accessibilityLabel={options.tabBarAccessibilityLabel}
                        testID={options.tabBarTestID}
                        onPress={onPress}
                        onLongPress={onLongPress}
                        style={styles.subContainer}
                    >
                        {icon}
                        <TextComp
                            text={route.name}
                            style={{
                                color: isFocused ? commonColors.primary : colors.inputPlaceholder,
                                marginTop: moderateScale(8)
                            }}
                        />
                    </TouchableOpacity>
                );
            })}
            </View>
        </View>
    );
};

// define your styles

const TAB_BAR_MARGIN_BOTTOM = moderateScale(24);
const TAB_BAR_MARGIN_HORIZONTAL = moderateScale(20);
const TAB_BAR_BORDER_RADIUS = moderateScale(36);

const useRTLStyles = (isRTL: boolean, theme: ThemeType) => {
    const colors = Colors[theme];
    return useMemo(() => StyleSheet.create({
        wrapper: {
            position: 'absolute',
            left: TAB_BAR_MARGIN_HORIZONTAL,
            right: TAB_BAR_MARGIN_HORIZONTAL,
            bottom: TAB_BAR_MARGIN_BOTTOM,
            alignItems: 'center',
        },
        container: {
            width: '100%',
            flexDirection: isRTL ? 'row-reverse' : 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: colors.background,
            paddingHorizontal: moderateScale(30),
            minHeight: moderateScale(72),
            borderRadius: TAB_BAR_BORDER_RADIUS,
            shadowColor: '#000',
            shadowOffset: {
                width: 0,
                height: 4,
            },
            shadowOpacity: 0.15,
            shadowRadius: 12,
            elevation: 8,
        },
        subContainer: {
            alignItems: 'center',
            justifyContent: 'center',
        },
    }), [isRTL, theme]);
};

//make this component available to the app
export default React.memo(MyTabBar);
