import "@/global.css";
import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-xl font-bold text-success">
        Welcome to Don&apos;t break the bank app
      </Text>
      <Link
        href="/onboarding"
        className="mt-4 rounded bg-primary p-4 text-white"
      >
        Get Started
      </Link>
      <Link
        href="/(auth)/sign-in"
        className="mt-4 rounded bg-primary p-4 text-white"
      >
        Go to sign in
      </Link>
      <Link
        href="/(auth)/sign-up"
        className="mt-4 rounded bg-primary p-4 text-white"
      >
        Go to sign up
      </Link>
      <Link
        href="/subscriptions/spotify"
        className="mt-4 rounded bg-primary p-4 text-white"
      >
        Go to Spotify Subscription
      </Link>
      <Link
        href="/subscriptions/[id]"
        className="mt-4 rounded bg-primary p-4 text-white"
      >
        Go to Apple Music Subscription
      </Link>
    </View>
  );
}
