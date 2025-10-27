import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Colors } from '../theme';

import { RootStackParamList, MainTabParamList, HomeStackParamList } from '../types';
import DashboardScreen from '../screens/DashboardScreen';
import WatchScreen from '../screens/WatchScreen';
import MediaLibraryScreen from '../screens/MediaLibraryScreen';
import TicketsScreen from '../screens/TicketsScreen';
import MovieDetailScreen from '../screens/MovieDetailScreen';
import TrailerPlayerScreen from '../screens/TrailerPlayerScreen';
import TabBarIcon from '../components/TabBarIcon';

const Tab = createBottomTabNavigator<MainTabParamList>();
const Stack = createStackNavigator<RootStackParamList>();
const HomeStack = createStackNavigator<HomeStackParamList>();

// Watch Stack Navigator
function WatchStackNavigator() {
  return (
    <HomeStack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <HomeStack.Screen name="Watch" component={WatchScreen} />
      <HomeStack.Screen
        name="MovieDetail"
        component={MovieDetailScreen}
        options={{
          headerShown: true,
          title: 'Movie Details',
        }}
      />
      <HomeStack.Screen
        name="TrailerPlayer"
        component={TrailerPlayerScreen}
        options={{
          headerShown: false,
          presentation: 'modal',
        }}
      />
    </HomeStack.Navigator>
  );
}

// Media Library Stack Navigator
function MediaLibraryStackNavigator() {
  return (
    <HomeStack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <HomeStack.Screen name="MediaLibrary" component={MediaLibraryScreen} />
      <HomeStack.Screen
        name="MovieDetail"
        component={MovieDetailScreen}
        options={{
          headerShown: true,
          title: 'Movie Details',
        }}
      />
      <HomeStack.Screen
        name="TrailerPlayer"
        component={TrailerPlayerScreen}
        options={{
          headerShown: false,
          presentation: 'modal',
        }}
      />
    </HomeStack.Navigator>
  );
}

// Tab bar icon renderer
const getTabBarIcon = (routeName: string, focused: boolean) => {
  switch (routeName) {
    case 'Dashboard':
      return <TabBarIcon name="apps-outline" focused={focused} label="Dashboard" />;
    case 'Watch':
      return <TabBarIcon name="play-circle-outline" focused={focused} label="Watch" />;
    case 'MediaLibrary':
      return <TabBarIcon name="search-outline" focused={focused} label="Media Library" />;
    case 'Tickets':
      return <TabBarIcon name="ticket-outline" focused={focused} label="More" />;
    default:
      return <TabBarIcon name="help-outline" focused={focused} label="Help" />;
  }
};

// Main Tab Navigator
function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => getTabBarIcon(route.name, focused),
        tabBarStyle: {
          backgroundColor: Colors.tabBarBackground,
          borderTopColor: Colors.cardBorder,
          borderTopWidth: 1,
          height: 90,
          paddingBottom: 15,
          paddingTop: 15,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarLabel: '',
        }}
      />
      <Tab.Screen
        name="Watch"
        component={WatchStackNavigator}
        options={{
          tabBarLabel: '',
        }}
      />
      <Tab.Screen
        name="MediaLibrary"
        component={MediaLibraryStackNavigator}
        options={{
          tabBarLabel: '',
        }}
      />
      <Tab.Screen
        name="Tickets"
        component={TicketsScreen}
        options={{
          tabBarLabel: '',
        }}
      />
    </Tab.Navigator>
  );
}

// Root Stack Navigator
function RootStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="MainTabs" component={MainTabNavigator} />
    </Stack.Navigator>
  );
}

// Main App Navigator
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <RootStackNavigator />
    </NavigationContainer>
  );
}
