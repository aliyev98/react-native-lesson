import { Stack } from 'expo-router';
import { Provider } from 'react-redux'; // 1. Provider-i import edirik
import { store } from '../redux/store'; // 2. Yaratdığımız store-u import edirik

export default function RootLayout() {
  return (
    // 3. Bütün Stack-i Provider ilə bürüyürük ki, hər səhifə Redux-a əlçatan olsun
    <Provider store={store}>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: '#007AFF',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Trendy Store 🛒' }} />
        <Stack.Screen name="product/[id]" options={{ title: 'Məhsulun Ətraflı Baxışı' }} />
      </Stack>
    </Provider>
  );
}