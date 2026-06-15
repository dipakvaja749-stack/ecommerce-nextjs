// components/providers/store-initializer.tsx
"use client";

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useAppDispatch } from "@/lib/store/hooks";
import { fetchCartCount } from "@/lib/store/slices/cartSlice";
import { fetchWishlist }  from "@/lib/store/slices/wishlistSlice";
import { resetCart }      from "@/lib/store/slices/cartSlice";
import { resetWishlist }  from "@/lib/store/slices/wishlistSlice";

export function StoreInitializer() {
  const { status }  = useSession();
  const dispatch    = useAppDispatch();

  useEffect(() => {
    if (status === "authenticated") {
      dispatch(fetchCartCount());
      dispatch(fetchWishlist());
    }
    if (status === "unauthenticated") {
      dispatch(resetCart());
      dispatch(resetWishlist());
    }
  }, [status, dispatch]);

  return null;
}