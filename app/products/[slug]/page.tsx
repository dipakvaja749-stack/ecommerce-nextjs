// import { notFound } from "next/navigation";
// import { getProductBySlugService } from "@/app/lib/actions/product/product.service";
// import ProductDetailsClient from "@/components/ProductDetailsClient";

// export default async function ProductDetailsPage({
//   params,
// }: {
//   params: Promise<{ slug: string }>;
// }) {
//   const { slug } = await params;

//   const product = await getProductBySlugService(slug);  // ✅ correct call

//   if (!product) return notFound();

//   return <ProductDetailsClient product={product} />;
// }
import { notFound } from "next/navigation";
import { getProductBySlugService } from "@/app/lib/actions/product/product.service";
import ProductDetailsClient from "@/components/ProductDetailsClient";

// 💡 જો તમારી પાસે નિક્સ-ઓથ (NextAuth) સેશન અથવા સર્વિસ રેડી હોય તો અહિયાં ઈમ્પોર્ટ કરો:
// import { getServerSession } from "next-auth";
// import { authOptions } from "@/app/api/auth/[...nextauth]/route";
// import { toggleWishlistService, checkWishlistStatus } from "@/app/lib/actions/wishlist/wishlist.service";
// import { addToCartService } from "@/app/lib/actions/cart/cart.service";

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // ૧. પ્રોડક્ટ ડેટા ફેચ કરો
  const product = await getProductBySlugService(slug);

  if (!product) return notFound();

  // ૨. યુઝર લોગઇન છે કે નહીં અને આ પ્રોડક્ટ વિશલિસ્ટમાં છે કે નહીં તે સર્વર સાઇડ ચેક કરો
  // const session = await getServerSession(authOptions);
  // const isWished = session ? await checkWishlistStatus(product.id, session.user.id) : false;
  const isWished = false; // હાલ પૂરતું ફોલ્સ રાખ્યું છે, ડેટાબેઝ કનેક્ટ કરી લાઈવ કરી શકો છો.

  // ૩. Server Action: વિશલિસ્ટ ટોગલ કરવા માટે
  async function handleWishlistToggle(productId: string) {
    "use server";
    try {
      console.log(`સર્વર પર વિશલિસ્ટ રિક્વેસ્ટ આવી: ${productId}`);
      // અહિયાં તમારું DB કે API લોજિક આવશે:
      // await toggleWishlistService(productId);
    } catch (error) {
      console.error("Server Wishlist Action Error:", error);
      throw error; // આ ક્લાયન્ટ સાઇડ catch બ્લોકને એરર પાસ કરશે
    }
  }

  // ૪. Server Action: કાર્ટમાં ડેટા એડ કરવા માટે (ક્લાયન્ટમાંથી જથ્થો - quantity પણ મળશે)
  async function handleAddToCart(productId: string, quantity: number) {
    "use server";
    try {
      console.log(`સર્વર કાર્ટ એક્શન: Product: ${productId}, Qty: ${quantity}`);
      // અહિયાં તમારી કાર્ટ સર્વિસને કોલ કરો:
      // await addToCartService(productId, quantity);
    } catch (error) {
      console.error("Server Cart Action Error:", error);
      throw error;
    }
  }

  return (
    <ProductDetailsClient 
      product={product} 
      isWished={isWished}
      onWishlistToggle={handleWishlistToggle}
      onAddToCart={handleAddToCart}
    />
  );
}