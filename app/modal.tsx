import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import {
  CustomPurchaseControllerProvider,
  SuperwallLoaded,
  SuperwallLoading,
  SuperwallProvider
} from "expo-superwall";
import { ActivityIndicator } from "react-native";

export default function ModalScreen() {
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
      <SuperwallProvider apiKeys={{ ios: "pk_Mq_q50uo_XXdZy1D9dOBC" /* android: API_KEY */ }}>
        <SuperwallLoading>
          <ActivityIndicator style={{ flex: 1 }} />
        </SuperwallLoading>
        <SuperwallLoaded>
          <ThemedView style={styles.container}>
            <ThemedText type="title">This is a modal</ThemedText>
            <Link href="/" dismissTo style={styles.link}>
              <ThemedText type="link">Go to home screen</ThemedText>
            </Link>
          </ThemedView>
        </SuperwallLoaded>
      </SuperwallProvider>
    </CustomPurchaseControllerProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
});
