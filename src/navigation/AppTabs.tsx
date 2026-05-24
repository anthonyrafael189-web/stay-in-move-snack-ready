import React from "react";
import { Platform, Pressable, Text, View } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import type { BottomTabBarButtonProps } from "@react-navigation/bottom-tabs";
import { NavigationContainer, DarkTheme } from "@react-navigation/native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { DailyWorkoutScreen } from "../screens/DailyWorkoutScreen";
import { HomeDashboardScreen } from "../screens/HomeDashboardScreen";
import { ProfileScreen } from "../screens/ProfileScreen";
import { RoutinesScreen } from "../screens/RoutinesScreen";
import { SocialScreen } from "../screens/SocialScreen";
import { TabParamList } from "../types/sports";

const Tab = createBottomTabNavigator<TabParamList>();

const appTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: "#000000",
    card: "#09090B",
    border: "rgba(255,255,255,0.08)",
    primary: "#34D399",
    text: "#FFFFFF"
  }
};

const icons: Record<keyof TabParamList, { active: string; inactive: string }> = {
  Social: {
    active: "account-group",
    inactive: "account-group-outline"
  },
  Treino: {
    active: "timer",
    inactive: "timer-outline"
  },
  Home: {
    active: "home",
    inactive: "home-outline"
  },
  Planilhas: {
    active: "clipboard-text",
    inactive: "clipboard-text-outline"
  },
  Perfil: {
    active: "account-circle",
    inactive: "account-circle-outline"
  }
};

function HomeTabButton({ accessibilityState, onPress }: BottomTabBarButtonProps) {
  const focused = Boolean(accessibilityState?.selected);

  return (
    <Pressable
      onPress={onPress}
      className="top-[-24px] flex-1 items-center justify-center"
      accessibilityRole="button"
      accessibilityState={accessibilityState}
    >
      <View
        className={`h-16 w-16 items-center justify-center rounded-full border-[5px] border-black ${
          focused ? "bg-emerald-400" : "bg-zinc-900"
        }`}
      >
        <MaterialCommunityIcons
          name={focused ? "home" : "home-outline"}
          size={30}
          color={focused ? "#050505" : "#34D399"}
        />
      </View>
      <Text className={`mt-1 text-[11px] font-black ${focused ? "text-emerald-300" : "text-zinc-500"}`}>
        Home
      </Text>
    </Pressable>
  );
}

export function AppTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          position: "absolute",
          left: 16,
          right: 16,
          bottom: Platform.OS === "ios" ? 24 : 16,
          height: 74,
          borderTopWidth: 1,
          borderWidth: 1,
          borderColor: "rgba(255,255,255,0.08)",
          borderRadius: 28,
          backgroundColor: "#09090B",
          paddingTop: 8,
          paddingBottom: Platform.OS === "ios" ? 14 : 10,
          shadowColor: "#000000",
          shadowOpacity: 0.35,
          shadowRadius: 20,
          elevation: 16
        },
        tabBarActiveTintColor: "#34D399",
        tabBarInactiveTintColor: "#71717A",
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "800"
        },
        tabBarIcon: ({ focused, color, size }) => {
          const icon = icons[route.name as keyof TabParamList];
          return (
            <MaterialCommunityIcons
              name={(focused ? icon.active : icon.inactive) as never}
              size={size}
              color={color}
            />
          );
        }
      })}
    >
      <Tab.Screen name="Social" component={SocialScreen} />
      <Tab.Screen name="Treino" component={DailyWorkoutScreen} />
      <Tab.Screen
        name="Home"
        component={HomeDashboardScreen}
        options={{
          tabBarLabel: "",
          tabBarButton: (props) => <HomeTabButton {...props} />
        }}
      />
      <Tab.Screen name="Planilhas" component={RoutinesScreen} />
      <Tab.Screen name="Perfil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export function AppNavigator() {
  return (
    <NavigationContainer theme={appTheme}>
      <AppTabs />
    </NavigationContainer>
  );
}
