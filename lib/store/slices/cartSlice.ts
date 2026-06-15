// // // lib/store/slices/cartSlice.ts
// // import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// // import axios from "axios";

// // interface CartState {
// //   count: number;
// //   loading: boolean;
// // }

// // const initialState: CartState = {
// //   count: 0,
// //   loading: false,
// // };

// // export const fetchCartCount = createAsyncThunk(
// //   "cart/fetchCount",
// //   async (_, { rejectWithValue }) => {
// //     try {
// //       const res = await axios.get("/api/cart");
// //       return res.data.cart?.cartItems?.length ?? 0;
// //     } catch {
// //       return rejectWithValue(0);
// //     }
// //   }
// // );

// // const cartSlice = createSlice({
// //   name: "cart",
// //   initialState,
// //   reducers: {
// //     setCartCount: (state, action) => {
// //       state.count = action.payload;
// //     },
// //     incrementCart: (state) => {
// //       state.count += 1;
// //     },
// //     decrementCart: (state) => {
// //       state.count = Math.max(0, state.count - 1);
// //     },
// //     resetCart: (state) => {
// //       state.count = 0;
// //     },
// //   },
// //   extraReducers: (builder) => {
// //     builder
// //       .addCase(fetchCartCount.pending, (state) => {
// //         state.loading = true;
// //       })
// //       .addCase(fetchCartCount.fulfilled, (state, action) => {
// //         state.count   = action.payload;
// //         state.loading = false;
// //       })
// //       .addCase(fetchCartCount.rejected, (state) => {
// //         state.loading = false;
// //       });
// //   },
// // });

// // export const { setCartCount, incrementCart, decrementCart, resetCart } =
// //   cartSlice.actions;
// // export default cartSlice.reducer;
// // lib/store/slices/cartSlice.ts
// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import axios from "axios";

// interface CartState {
//   count:   number;
//   loading: boolean;
// }

// const initialState: CartState = {
//   count:   0,
//   loading: false,
// };

// export const fetchCartCount = createAsyncThunk(
//   "cart/fetchCount",
//   async (_, { rejectWithValue }) => {
//     try {
//       const res = await axios.get("/api/cart");
//       // ✅ cartItems array length = count
//       return res.data.cart?.cartItems?.length ?? 0;
//     } catch {
//       return rejectWithValue(0);
//     }
//   }
// );

// const cartSlice = createSlice({
//   name: "cart",
//   initialState,
//   reducers: {
//     setCartCount:  (state, action) => { state.count = action.payload;               },
//     incrementCart: (state)         => { state.count += 1;                           },
//     decrementCart: (state)         => { state.count = Math.max(0, state.count - 1); },
//     resetCart:     (state)         => { state.count = 0;                            },
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchCartCount.pending,   (state)         => { state.loading = true;          })
//       .addCase(fetchCartCount.fulfilled, (state, action) => {
//         state.count   = action.payload;
//         state.loading = false;
//       })
//       .addCase(fetchCartCount.rejected,  (state)         => { state.loading = false; });
//   },
// });

// export const { setCartCount, incrementCart, decrementCart, resetCart } =
//   cartSlice.actions;
// export default cartSlice.reducer;
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

interface CartState {
  count:      number;
  productIds: string[]; // ✅ કઈ પ્રોડક્ટ કાર્ટમાં છે તેનું લિસ્ટ
  loading:    boolean;
}

const initialState: CartState = {
  count:      0,
  productIds: [],
  loading:    false,
};

// ✅ આ થંક હવે Count અને Product IDs બંને લાવશે
export const fetchCartCount = createAsyncThunk(
  "cart/fetchCount",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get("/api/cart");
      const cartItems = res.data.cart?.cartItems ?? [];
      
      // ધારો કે તમારા cartItem ઓબ્જેક્ટમાં 'productId' પ્રોપર્ટી છે
      const productIds = cartItems.map((item: any) => item.productId);

      return {
        count: cartItems.length,
        productIds: productIds,
      };
    } catch {
      return rejectWithValue({ count: 0, productIds: [] });
    }
  }
);

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setCartCount: (state, action: PayloadAction<number>) => { 
      state.count = action.payload; 
    },
    // ✅ ઓપ્ટિમિસ્ટિક અપડેટ વખતે પ્રોડક્ટ આઈડી એડ કરો
    incrementCart: (state, action: PayloadAction<string>) => { 
      state.count += 1; 
      if (!state.productIds.includes(action.payload)) {
        state.productIds.push(action.payload);
      }
    },
    // ✅ રીમૂવ કરતી વખતે પ્રોડક્ટ આઈડી પણ કાઢી નાખો
    decrementCart: (state, action: PayloadAction<string>) => { 
      state.count = Math.max(0, state.count - 1); 
      state.productIds = state.productIds.filter((id) => id !== action.payload);
    },
    resetCart: (state) => { 
      state.count = 0; 
      state.productIds = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCartCount.pending, (state) => { 
        state.loading = true; 
      })
      .addCase(fetchCartCount.fulfilled, (state, action: any) => {
        state.count      = action.payload.count;
        state.productIds = action.payload.productIds; // ✅ સ્ટોરમાં આઈડી સેવ થઈ ગઈ
        state.loading    = false;
      })
      .addCase(fetchCartCount.rejected, (state) => { 
        state.loading = false; 
      });
  },
});

export const { setCartCount, incrementCart, decrementCart, resetCart } = cartSlice.actions;
export default cartSlice.reducer;