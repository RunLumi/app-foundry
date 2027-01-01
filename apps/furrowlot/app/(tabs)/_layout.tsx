import { Tabs } from 'expo-router';
import { Icon, type IconName } from '@foundry/icons';
import { usePaint } from '../../src/ui/theme.ts';
import { t } from '../../src/i18n/index.ts';

/** Three standing views of the same log: the table today, the field from above, the season so far. */
export default function TabsLayout() {
  const p = usePaint();
  const tab = (title: string, icon: IconName) => ({
    title,
    tabBarIcon: ({ focused }: { focused: boolean }) => (
      <Icon
        name={icon}
        size={24}
        color={focused ? p.leaf : p.faded}
        weight={focused ? 'semibold' : 'regular'}
      />
    ),
  });
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: p.leaf,
        tabBarInactiveTintColor: p.faded,
        tabBarStyle: { backgroundColor: p.sheet, borderTopColor: p.rule },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
        sceneStyle: { backgroundColor: p.paper },
      }}
    >
      <Tabs.Screen name="index" options={tab(t.today, 'scale')} />
      <Tabs.Screen name="field" options={tab(t.field, 'area')} />
      <Tabs.Screen name="season" options={tab(t.season, 'chart')} />
    </Tabs>
  );
}
