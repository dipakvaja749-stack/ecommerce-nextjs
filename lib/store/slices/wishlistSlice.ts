// // lib/store/slices/wishlistSlice.ts
// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import axios from "axios";

// interface WishlistState {
//   count:   number;
//   ids:     string[];   // ← wished product IDs (isWished() fast check)
//   loading: boolean;
// }

// const initialState: WishlistState = {
//   count:   0,
//   ids:     [],
//   loading: false,
// };

// export const fetchWishlist = createAsyncThunk(
//   "wishlist/fetch",
//   async (_, { rejectWithValue }) => {
//     try {
//       const res = await axios.get("/api/wishlist");
//       const items = res.data.items ?? [];
//       return {
//         count: items.length,
//         ids:   items.map((i: any) => i.productId) as string[],
//       };
//     } catch {
//       return rejectWithValue({ count: 0, ids: [] });
//     }
//   }
// );

// const wishlistSlice = createSlice({
//   name: "wishlist",
//   initialState,
//   reducers: {
//     addToWishlistStore: (state, action: { payload: string }) => {
//       if (!state.ids.includes(action.payload)) {
//         state.ids.push(action.payload);
//         state.count += 1;
//       }
//     },
//     removeFromWishlistStore: (state, action: { payload: string }) => {
//       state.ids   = state.ids.filter((id) => id !== action.payload);
//       state.count = Math.max(0, state.count - 1);
//     },
//     resetWishlist: (state) => {
//       state.count = 0;
//       state.ids   = [];
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchWishlist.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(fetchWishlist.fulfilled, (state, action) => {
//         state.count   = action.payload.count;
//         state.ids     = action.payload.ids;
//         state.loading = false;
//       })
//       .addCase(fetchWishlist.rejected, (state) => {
//         state.loading = false;
//       });
//   },
// });

// export const { addToWishlistStore, removeFromWishlistStore, resetWishlist } =
//   wishlistSlice.actions;
// export default wishlistSlice.reducer;
// lib/store/slices/wishlistSlice.ts
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

interface WishlistState {
  count:   number;
  ids:     string[];
  loading: boolean;
}

const initialState: WishlistState = {
  count:   0,
  ids:     [],
  loading: false,
};

export const fetchWishlist = createAsyncThunk(
  "wishlist/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const res   = await axios.get("/api/wishlist");
      const items = res.data.items ?? [];
      return {
        count: items.length,
        ids:   items.map((i: { productId: string }) => i.productId),
      };
    } catch {
      return rejectWithValue({ count: 0, ids: [] });
    }
  }
);

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    addToWishlistStore: (state, action: { payload: string }) => {
      if (!state.ids.includes(action.payload)) {
        state.ids.push(action.payload);
        state.count += 1;
      }
    },
    removeFromWishlistStore: (state, action: { payload: string }) => {
      state.ids   = state.ids.filter((id) => id !== action.payload);
      state.count = Math.max(0, state.count - 1);
    },
    resetWishlist: (state) => {
      state.count = 0;
      state.ids   = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.pending,   (state)          => { state.loading = true;  })
      .addCase(fetchWishlist.fulfilled, (state, action)  => {
        state.ids     = action.payload.ids;
        state.count   = action.payload.count;
        state.loading = false;
      })
      .addCase(fetchWishlist.rejected,  (state)          => { state.loading = false; });
  },
});

export const { addToWishlistStore, removeFromWishlistStore, resetWishlist } =
  wishlistSlice.actions;
export default wishlistSlice.reducer;