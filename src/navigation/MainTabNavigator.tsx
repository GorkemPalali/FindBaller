import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/Home/HomeScreen';
import SoloMapScreen from '../screens/Solo/SoloMapScreen';
import StoreScreen from '../screens/Store/StoreScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import MatchStack from './MatchStack';

export type MainTabParamList = {
  Home: undefined;
  Match: undefined;
  Solo: undefined;
  Store: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

const MainTabNavigator = () => (
  <Tab.Navigator screenOptions={{headerShown: false}}>
    <Tab.Screen name="Home" component={HomeScreen} />
    <Tab.Screen name="Match" component={MatchStack} />
    <Tab.Screen name="Solo" component={SoloMapScreen} />
    <Tab.Screen name="Store" component={StoreScreen} />
    <Tab.Screen name="Profile" component={ProfileScreen} />
  </Tab.Navigator>
);

export default MainTabNavigator;
