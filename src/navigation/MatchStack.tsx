import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import MatchLobbyScreen from '../screens/Match/MatchLobbyScreen';
import MatchGameScreen from '../screens/Match/MatchGameScreen';
import MatchResultScreen from '../screens/Match/MatchResultScreen';

export type MatchStackParamList = {
  MatchLobby: undefined;
  MatchGame: undefined;
  MatchResult: undefined;
};

const Stack = createNativeStackNavigator<MatchStackParamList>();

const MatchStack = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="MatchLobby" component={MatchLobbyScreen} />
    <Stack.Screen name="MatchGame" component={MatchGameScreen} />
    <Stack.Screen name="MatchResult" component={MatchResultScreen} />
  </Stack.Navigator>
);

export default MatchStack;
