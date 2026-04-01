import { MaterialCommunityIcons } from '@expo/vector-icons';
import { HomeIcon, HomeInactiveIcon, ProfileInactiveIcon } from '@/assets/icons';
import {
  Home,
  MyRidesScreen,
  Profile,
  Publish
} from '@/screens';
import { Colors } from '@/styles/colors';
import fontFamily from '@/styles/fontFamily';
import { moderateScale } from '@/styles/scaling';
import { BottomTabNavigationOptions, createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import MyTabBar from './MyTabBar';
import { MainStackParamList } from './types';
import { useTheme } from '@/context/ThemeContext';

const Tab = createBottomTabNavigator<MainStackParamList>();

export const MainStack = () => {

  const { theme } = useTheme();
  const colors = Colors[theme];

  const screenOptions: BottomTabNavigationOptions = {
    headerShown: false,
    tabBarShowLabel: true,
    tabBarLabelStyle: {
      fontSize: moderateScale(12),
      fontFamily: fontFamily.medium,
      color: colors.text,
    },
    tabBarStyle: {
      position: 'absolute',
      backgroundColor: 'transparent',
      borderTopWidth: 0,
      elevation: 0,
      shadowOpacity: 0,
    },
  };

  return (
    <Tab.Navigator
      screenOptions={screenOptions}
      id={undefined}
      tabBar={(props) => <MyTabBar {...props} />}
    >
      <Tab.Screen name="Home" component={Home}
        options={{
          tabBarIcon: ({ color, focused }) => (
            focused ? <HomeIcon color={color} /> : <HomeInactiveIcon color={color} />
          ),
        }} />
      <Tab.Screen name="MyRidesScreen" component={MyRidesScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <MaterialCommunityIcons
              name={focused ? 'format-list-bulleted' : 'format-list-bulleted'}
              size={24}
              color={color}
            />
          ),
        }} />
      <Tab.Screen name="Profile" component={Profile} options={{
        tabBarIcon: ({ color, focused }) => (
          focused ? <ProfileInactiveIcon color={color} /> : <ProfileInactiveIcon color={color} />
        ),
      }} />
      <Tab.Screen name="Publish" component={Publish} options={{
        tabBarIcon: ({ color }) => (
          <MaterialCommunityIcons name="plus" size={24} color={color} />
        ),
      }} />
      <Tab.Screen name="Message" component={Publish} options={{
        tabBarIcon: ({ color }) => (
          <MaterialCommunityIcons name="message-outline" size={24} color={color} />
        ),
      }} />
    </Tab.Navigator>
  );
}; 