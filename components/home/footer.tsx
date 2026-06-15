import Link from "next/link";
// import {
//   Facebook, Instagram, Twitter, Youtube, Linkedin,
//   Phone, Mail, MapPin, ArrowRight, Shield, CreditCard, Truck,
// } from "lucide-react";
// import {
//   FacebookIcon,
//   Instagram,
//   Twitter,
//   Youtube,
//   Linkedin,
//   Phone,
//   Mail,
//   MapPin,
//   ArrowRight,
//   Shield,
//   CreditCard,
//   Truck,
// } from "lucide-react";
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Shield,
  CreditCard,
  Truck,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";
const FOOTER_LINKS = {
  Company: ["About Us", "Careers", "Press", "Blog", "Affiliate"],
  Products: ["Electronics", "Fashion", "Home & Living", "Beauty", "Sports"],
  Support: [
    "Help Center",
    "Track Order",
    "Return Policy",
    "Shipping Info",
    "Contact Us",
  ],
  Legal: [
    "Privacy Policy",
    "Terms of Service",
    "Cookie Policy",
    "Refund Policy",
  ],
};

const PAYMENT_METHODS = [
  "Visa",
  "Mastercard",
  "UPI",
  "Paytm",
  "PhonePe",
  "NetBanking",
  "COD",
  "EMI",
];

export function Footer() {
  return (
    <footer className="bg-zinc-900 text-zinc-400">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 bg-amber-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/30">
                <span className="text-white font-black text-lg">A</span>
              </div>
              <span className="font-black text-xl text-white">Aurum</span>
            </Link>
            <p className="text-sm leading-relaxed mb-5 max-w-xs">
              India s premium ecommerce destination. 10M+ products, 500+ brands,
              lightning-fast delivery.
            </p>

            {/* Contact */}
            <div className="flex flex-col gap-3 mb-6">
              {[
                { icon: Phone, text: "+91 98765 43210" },
                { icon: Mail, text: "support@aurum.store" },
                { icon: MapPin, text: "Mumbai, Maharashtra, India" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2.5 text-sm">
                  <Icon className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="flex gap-2">
              {[
                { icon: FaFacebookF, href: "#" },
                { icon: FaInstagram, href: "#" },
                { icon: FaTwitter, href: "#" },
                { icon: FaYoutube, href: "#" },
                { icon: FaLinkedinIn, href: "#" },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 bg-zinc-800 hover:bg-amber-500 hover:text-zinc-900 text-zinc-400 rounded-xl flex items-center justify-center transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-black text-white text-sm mb-5 uppercase tracking-wider">
                {title}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href={`/${link.toLowerCase().replace(/\s+/g, "-")}`}
                      className="text-sm hover:text-amber-400 transition-colors flex items-center gap-1 group"
                    >
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all" />
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Trust badges */}
      <div className="border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-wrap items-center justify-center gap-6 mb-6">
            {[
              { icon: Shield, text: "100% Secure Shopping" },
              { icon: Truck, text: "Free Shipping ₹999+" },
              { icon: CreditCard, text: "Easy EMI Available" },
            ].map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-2 text-sm text-zinc-500"
              >
                <Icon className="w-4 h-4 text-amber-500" />
                {text}
              </div>
            ))}
          </div>

          {/* Payment methods */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
            <span className="text-xs text-zinc-600 mr-2">We accept:</span>
            {PAYMENT_METHODS.map((m) => (
              <span
                key={m}
                className="px-3 py-1 bg-zinc-800 border border-zinc-700 text-zinc-300 text-[10px] font-semibold rounded-lg"
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-zinc-800 py-5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-600">
          <p>
            © {new Date().getFullYear()} Aurum Store Pvt. Ltd. All rights
            reserved.
          </p>
          <div className="flex gap-4">
            <Link
              href="/privacy"
              className="hover:text-zinc-400 transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="hover:text-zinc-400 transition-colors"
            >
              Terms
            </Link>
            <Link
              href="/sitemap"
              className="hover:text-zinc-400 transition-colors"
            >
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
