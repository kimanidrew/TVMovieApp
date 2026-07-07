import React, {useEffect, useState} from 'react';
import {
  StatusBar,
  BackHandler,
  View,
  StyleSheet,
} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';

import SplashScreen from './src/components/SplashScreen';
import ProfileSelector, {
  Profile,
} from './src/components/ProfileSelector';
import ErrorBoundary from './src/components/ErrorBoundary';
import HomeScreen from './src/screens/HomeScreen';

import {
  getCatalog,
  CatalogSection,
} from './src/api/catalog';

type AppState =
  | 'splash'
  | 'profiles'
  | 'home';

export default function App() {
  const [state, setState] =
    useState<AppState>('splash');

  const [sections, setSections] =
    useState<CatalogSection[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [profile, setProfile] =
    useState<Profile | null>(null);

  useEffect(() => {
    loadCatalog();
  }, []);

  const loadCatalog = async () => {
    try {
      const data = await getCatalog();
      setSections(data);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const sub =
      BackHandler.addEventListener(
        'hardwareBackPress',
        () => {
          switch (state) {
            case 'home':
              setState('profiles');
              return true;

            case 'profiles':
              return false;

            default:
              return false;
          }
        },
      );

    return () => sub.remove();
  }, [state]);

  if (loading) {
    return (
      <SafeAreaProvider>
        <View style={styles.appContainer}>
          <StatusBar hidden />
        </View>
      </SafeAreaProvider>
    );
  }

  if (state === 'splash') {
    return (
      <SafeAreaProvider>
        <View style={styles.appContainer}>
          <StatusBar hidden />
          <SplashScreen
            onFinish={() =>
              setState('profiles')
            }
          />
        </View>
      </SafeAreaProvider>
    );
  }

  if (state === 'profiles') {
    return (
      <SafeAreaProvider>
        <View style={styles.appContainer}>
          <StatusBar hidden />
          <ProfileSelector
            onSelect={p => {
              setProfile(p);
              setState('home');
            }}
          />
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <View style={styles.appContainer}>
        <ErrorBoundary>
          <StatusBar hidden />
          <HomeScreen
            sections={sections}
          />
        </ErrorBoundary>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
});