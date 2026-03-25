import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ProductsProvider } from '../src/context/ProductsContext';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ProductsProvider>
        <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }} />
      </ProductsProvider>
    </SafeAreaProvider>
  );
}
