import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Səbətdəki hər bir məhsulun tipi (Məhsulun öz məlumatları + sayı)
interface CartItem {
  id: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // 1. Məhsulu səbətə əlavə etmək
    addToCart: (state, action: PayloadAction<Omit<CartItem, 'quantity'>>) => {
      const itemInCart = state.items.find((item) => item.id === action.payload.id);
      
      if (itemInCart) {
        // Əgər məhsul artıq səbətdə varsa, sayını 1 artırırıq
        itemInCart.quantity++;
      } else {
        // Yoxdursa, yeni məhsul kimi səbətə əlavə edirik (sayını 1 təyin edərək)
        state.items.push({ ...action.payload, quantity: 1 });
      }
    },
    // 2. Məhsulu səbətdən tamamilə silmək
    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    // 3. Səbətdəki məhsulun sayını dəyişmək (+ və ya - üçün)
    updateQuantity: (state, action: PayloadAction<{ id: number; quantity: number }>) => {
      const item = state.items.find((item) => item.id === action.payload.id);
      if (item) {
        item.quantity = action.payload.quantity;
      }
    }
  },
});

export const { addToCart, removeFromCart, updateQuantity } = cartSlice.actions;
export default cartSlice.reducer;