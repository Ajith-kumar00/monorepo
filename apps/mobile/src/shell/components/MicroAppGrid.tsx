
import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import type { MicroAppItem } from '../../micro-apps/universal-dining/types';

interface Props {
  apps: MicroAppItem[];
  onAppPress: (appId: string) => void;
}

function MicroAppGrid({ apps, onAppPress }: Props) {
  const enabledApps = apps.filter((app) => app.enabled);

  return (
    <View style={styles.container}>
      {enabledApps.map((app) => (
        <TouchableOpacity
          key={app.appId}
          style={styles.appItem}
          onPress={() => onAppPress(app.appId)}
        >
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>
              {app.icon === 'utensils' ? '🍽️' : '📱'}
            </Text>
          </View>
          <Text style={styles.appName}>{app.name}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

export default React.memo(MicroAppGrid);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
  },
  appItem: {
    width: '33.33%',
    alignItems: 'center',
    marginBottom: 20,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 18,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 28,
  },
  appName: {
    marginTop: 8,
    fontSize: 13,
    fontWeight: '600',
    color: '#202124',
  },
});
