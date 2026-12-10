import { Tabs } from 'expo-router/js-tabs';
import type { ColorValue } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Fonts } from '@/constants/theme';
import { useAuth } from '@/controllers/AuthController';
import { useTheme } from '@/hooks/use-theme';
import { Icon, type IconName } from '@/views/components/Icon';

function tabIcon(name: IconName) {
  return function TabIcon({ color }: { color: ColorValue }) {
    return <Icon name={name} size={22} color={typeof color === 'string' ? color : undefined} />;
  };
}

export default function TabLayout() {
  const theme = useTheme();
  const { seller } = useAuth();
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.textMuted,
        tabBarStyle: { backgroundColor: theme.surface, borderTopColor: theme.border, height: 60 + insets.bottom },
        tabBarItemStyle: { paddingBottom: 6 , paddingTop: 0 },
        tabBarLabelStyle: { fontFamily: Fonts.sans, fontSize: 11, lineHeight: 14, fontWeight: '600' },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: tabIcon('home') }} />
      <Tabs.Screen name="search" options={{ title: 'Suche', tabBarIcon: tabIcon('search') }} />
      <Tabs.Screen name="favorites" options={{ title: 'Favoriten', tabBarIcon: tabIcon('heart') }} />
      <Tabs.Screen name="purchases" options={{ title: 'Einkäufe', tabBarIcon: tabIcon('bag') }} />
      <Tabs.Screen
        name="add"
        options={{
          title: 'Hinzufügen',
          tabBarIcon: tabIcon('add'),
          href: seller ? undefined : null,
        }}
      />
    </Tabs>
  );
}
