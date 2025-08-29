// ...existing code...
import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';

import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.container}>
        <ThemedText type="title">Introduction</ThemedText>
        <HelloWave />

        <ThemedView style={styles.infoCard}>
          <ThemedText type="subtitle">Name</ThemedText>
          <ThemedText type="defaultSemiBold">Peter Julian M. Laroga</ThemedText>
        </ThemedView>

        <ThemedView style={styles.infoCard}>
          <ThemedText type="subtitle">School</ThemedText>
          <ThemedText>University of Science and Technology of Southern Philippines (USTP)</ThemedText>
        </ThemedView>

        <ThemedView style={styles.infoCard}>
          <ThemedText type="subtitle">Program</ThemedText>
          <ThemedText>BS Information Technology (BS IT)</ThemedText>
        </ThemedView>

        <ThemedView style={styles.infoCard}>
          <ThemedText type="subtitle">Year</ThemedText>
          <ThemedText>3rd Year</ThemedText>
        </ThemedView>

        <ThemedView style={styles.note}>
          <ThemedText>
            {Platform.select({
              ios: 'Press cmd + d',
              android: 'Press cmd + m',
              web: 'Press F12',
            })}{' '}
            to open developer tools.
          </ThemedText>
        </ThemedView>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  // ...existing code...
  container: {
    padding: 16,
    gap: 12,
  },
  infoCard: {
    backgroundColor: 'transparent',
    paddingVertical: 6,
    gap: 4,
  },
  note: {
    marginTop: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
// ...existing