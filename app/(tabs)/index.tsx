import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import {
  CustomPurchaseControllerProvider,
  SuperwallLoaded,
  SuperwallLoading,
  SuperwallProvider,
  usePlacement,
  useSuperwallEvents,
  useUser,
} from "expo-superwall";
import { ActivityIndicator, Button } from "react-native";

function HomeScreen() {

  const { identify, user, signOut, update, refresh, subscriptionStatus, setSubscriptionStatus } =
    useUser()

  useSuperwallEvents({
    onLog: (log) => console.log(log),
  })

  const { registerPlacement, state } = usePlacement({
    onError: (err) => console.error(err),
    onPresent: (info) => console.log("Paywall presented", info),
    onDismiss: (info, result) => console.log("Paywall dismissed", info, result),
  })

  const triggerPlacement = async () => {
    await registerPlacement({
      placement: "campaign_trigger"
    })
  }

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Welcome!</ThemedText>
        <HelloWave />
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Step 1: Try it</ThemedText>
        <ThemedText>
          Edit <ThemedText type="defaultSemiBold">app/(tabs)/index.tsx</ThemedText> to see changes.
          Press{' '}
          <ThemedText type="defaultSemiBold">
            {Platform.select({
              ios: 'cmd + d',
              android: 'cmd + m',
              web: 'F12',
            })}
          </ThemedText>{' '}
          to open developer tools.
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <Link href="/modal">
          <Link.Trigger>
            <ThemedText type="subtitle">Step 2: Explore</ThemedText>
          </Link.Trigger>
          <Link.Preview />
          <Link.Menu>
            <Link.MenuAction title="Action" icon="cube" onPress={() => alert('Action pressed')} />
            <Link.MenuAction
              title="Share"
              icon="square.and.arrow.up"
              onPress={() => alert('Share pressed')}
            />
            <Link.Menu title="More" icon="ellipsis">
              <Link.MenuAction
                title="Delete"
                icon="trash"
                destructive
                onPress={() => alert('Delete pressed')}
              />
            </Link.Menu>
          </Link.Menu>
        </Link>

        <ThemedText>
          {`Tap the Explore tab to learn more about what's included in this starter app.`}
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Step 3: Get a fresh start</ThemedText>
        <ThemedText>
          {`When you're ready, run `}
          <ThemedText type="defaultSemiBold">npm run reset-project</ThemedText> to get a fresh{' '}
          <ThemedText type="defaultSemiBold">app</ThemedText> directory. This will move the current{' '}
          <ThemedText type="defaultSemiBold">app</ThemedText> to{' '}
          <ThemedText type="defaultSemiBold">app-example</ThemedText>.
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Step 4: Open paywall placement</ThemedText>
        <Button title="Open paywall" onPress={triggerPlacement} />
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Step 5: </ThemedText>
        <Button title="Set Subscription Status Active"
        onPress={async () => {
          await setSubscriptionStatus({
            status: "ACTIVE",
            entitlements: [
              {
                id: "pro",
                type: "SERVICE_LEVEL",
              },
            ],
          })
          console.log("Subscription status set to active")
        }}
      />
      </ThemedView>
    </ParallaxScrollView>
  );
}

export default function Home() {
  return (
      <CustomPurchaseControllerProvider
        controller={{
          onPurchase: async (params) => {
            if (params.platform === "ios") {
              console.log("onPurchase", params)
            } else {
              console.log("onPurchase", params.productId)
            }
            // Set ur system here
            return {
              type: "purchased",
            }
          },
          onPurchaseRestore: async () => {
            console.log("onPurchaseRestore")
            // Set ur system here
            return {
              type: "failed",
            }
          },
        }}
      >
        <SuperwallProvider apiKeys={{ ios: "" /* android: API_KEY */ }}>
          <SuperwallLoading>
            <ActivityIndicator style={{ flex: 1 }} />
          </SuperwallLoading>
          <SuperwallLoaded>
            <HomeScreen />
          </SuperwallLoaded>
        </SuperwallProvider>
      </CustomPurchaseControllerProvider>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
