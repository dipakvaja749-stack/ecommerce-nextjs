// // "use client";

// // import * as React from "react";

// // import { NavMain } from "@/components/nav-main";
// // import { NavProjects } from "@/components/nav-projects";
// // import { NavUser } from "@/components/nav-user";
// // import { TeamSwitcher } from "@/components/team-switcher";
// // import {
// //   Sidebar,
// //   SidebarContent,
// //   SidebarFooter,
// //   SidebarHeader,
// //   SidebarRail,
// // } from "@/components/ui/sidebar";
// // import {
// //   GalleryVerticalEndIcon,
// //   AudioLinesIcon,
// //   TerminalIcon,
// //   TerminalSquareIcon,
// //   BotIcon,
// //   BookOpenIcon,
// //   Settings2Icon,
// //   FrameIcon,
// //   PieChartIcon,
// //   MapIcon,
// //   SettingsIcon,
// //   BarChart3Icon,
// //   CreditCardIcon,
// //   StarIcon,
// //   UsersIcon,
// //   ShoppingCartIcon,
// //   BadgeIcon,
// //   ShapesIcon,
// //   PackageIcon,
// //   LayoutDashboardIcon,
// // } from "lucide-react";

// // // This is sample data.
// // const data = {
// //   user: {
// //     name: "shadcn",
// //     email: "m@example.com",
// //     avatar: "/avatars/shadcn.jpg",
// //   },
// // teams: [
// //   {
// //     name: "Acme Inc",
// //     logo: GalleryVerticalEndIcon,
// //     plan: "Enterprise",
// //   },

// //   {
// //     name: "Acme Corp.",
// //     logo: AudioLinesIcon,
// //     plan: "Startup",
// //   },

// //   {
// //     name: "Evil Corp.",
// //     logo: TerminalIcon,
// //     plan: "Free",
// //   },
// // ],
// //   navMain: [
// //     {
// //       title: "Dashboard",
// //       url: "/dashboard",
// //       icon: LayoutDashboardIcon,
// //     },

// //     {
// //       title: "Products",
// //       url: "/dashboard/products",
// //       icon: PackageIcon,
// //     },

// //     {
// //       title: "Categories",
// //       url: "/dashboard/categories",
// //       icon: ShapesIcon,
// //     },

// //     {
// //       title: "Brands",
// //       url: "/dashboard/brands",
// //       icon: BadgeIcon,
// //     },

// //     {
// //       title: "Orders",
// //       url: "/dashboard/orders",
// //       icon: ShoppingCartIcon,
// //     },

// //     {
// //       title: "Customers",
// //       url: "/dashboard/customers",
// //       icon: UsersIcon,
// //     },

// //     {
// //       title: "Reviews",
// //       url: "/dashboard/reviews",
// //       icon: StarIcon,
// //     },

// //     {
// //       title: "Payments",
// //       url: "/dashboard/payments",
// //       icon: CreditCardIcon,
// //     },

// //     {
// //       title: "Analytics",
// //       url: "/dashboard/analytics",
// //       icon: BarChart3Icon,
// //     },

// //     {
// //       title: "Settings",
// //       url: "/dashboard/settings",
// //       icon: SettingsIcon,
// //     },
// //   ],
// //   projects: [
// //     {
// //       name: "Design Engineering",
// //       url: "#",
// //       icon: FrameIcon,
// //     },

// //     {
// //       name: "Sales & Marketing",
// //       url: "#",
// //       icon: PieChartIcon,
// //     },

// //     {
// //       name: "Travel",
// //       url: "#",
// //       icon: MapIcon,
// //     },
// //   ],
// // };

// // export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
// //   return (
// //     <Sidebar collapsible="icon" {...props}>
// //       <SidebarHeader>
// //         <TeamSwitcher teams={data.teams} />
// //       </SidebarHeader>
// //       <SidebarContent>
// //         <NavMain items={data.navMain} />
// //       </SidebarContent>
// //       <SidebarFooter>
// //         <NavUser user={data.user} />
// //       </SidebarFooter>
// //       <SidebarRail />
// //     </Sidebar>
// //   );
// // }
// "use client";

// import * as React from "react";

// import { NavMain } from "@/components/nav-main";
// import { NavUser } from "@/components/nav-user";
// import { TeamSwitcher } from "@/components/team-switcher";

// import {
//   Sidebar,
//   SidebarContent,
//   SidebarFooter,
//   SidebarHeader,
//   SidebarRail,
// } from "@/components/ui/sidebar";

// import {
//   GalleryVerticalEndIcon,
//   AudioLinesIcon,
//   TerminalIcon,
//   SettingsIcon,
//   BarChart3Icon,
//   CreditCardIcon,
//   StarIcon,
//   UsersIcon,
//   ShoppingCartIcon,
//   BadgeIcon,
//   ShapesIcon,
//   PackageIcon,
//   LayoutDashboardIcon,
// } from "lucide-react";

// const data = {
//   user: {
//     name: "Admin User",
//     email: "admin@example.com",
//     avatar: "/avatars/admin.jpg",
//   },

//   teams: [
//     {
//       name: "Aurum Admin",
//       logo: GalleryVerticalEndIcon,
//       plan: "Enterprise",
//     },

//     {
//       name: "Sales Team",
//       logo: AudioLinesIcon,
//       plan: "Startup",
//     },

//     {
//       name: "Development",
//       logo: TerminalIcon,
//       plan: "Pro",
//     },
//   ],

//   navMain: [
//     {
//       title: "Dashboard",
//       url: "/dashboard",
//       icon: LayoutDashboardIcon,
//     },

//     {
//       title: "Products",
//       url: "/dashboard/products",
//       icon: PackageIcon,
//     },

//     {
//       title: "Categories",
//       url: "/dashboard/categories",
//       icon: ShapesIcon,
//     },

//     {
//       title: "Brands",
//       url: "/dashboard/brands",
//       icon: BadgeIcon,
//     },

//     {
//       title: "Orders",
//       url: "/dashboard/orders",
//       icon: ShoppingCartIcon,
//     },

//     {
//       title: "Customers",
//       url: "/dashboard/customers",
//       icon: UsersIcon,
//     },

//     {
//       title: "Reviews",
//       url: "/dashboard/reviews",
//       icon: StarIcon,
//     },

//     {
//       title: "Payments",
//       url: "/dashboard/payments",
//       icon: CreditCardIcon,
//     },

//     {
//       title: "Analytics",
//       url: "/dashboard/analytics",
//       icon: BarChart3Icon,
//     },

//     {
//       title: "Settings",
//       url: "/dashboard/settings",
//       icon: SettingsIcon,
//     },
//   ],
// };

// export function AppSidebar(
//   props: React.ComponentProps<typeof Sidebar>
// ) {
//   return (
//     <Sidebar collapsible="icon" {...props}>
//       {/* Header */}
//       <SidebarHeader>
//         <TeamSwitcher teams={data.teams} />
//       </SidebarHeader>

//       {/* Main Content */}
//       <SidebarContent>
//         <NavMain items={data.navMain} />
//       </SidebarContent>

//       {/* Footer */}
//       <SidebarFooter>
//         <NavUser user={data.user} />
//       </SidebarFooter>

//       {/* Rail */}
//       <SidebarRail />
//     </Sidebar>
//   );
// }
"use client";

import * as React from "react";

import { NavMain } from "@/components/nav-main";
import { NavUser } from "@/components/nav-user";
import { TeamSwitcher } from "@/components/team-switcher";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

import {
  GalleryVerticalEndIcon,
  AudioLinesIcon,
  TerminalIcon,
  SettingsIcon,
  BarChart3Icon,
  CreditCardIcon,
  StarIcon,
  UsersIcon,
  ShoppingCartIcon,
  BadgeIcon,
  ShapesIcon,
  PackageIcon,
  LayoutDashboardIcon,
} from "lucide-react";

const data = {
  user: {
    name: "Admin User",
    email: "admin@example.com",
    avatar: "/avatars/admin.jpg",
  },

  teams: [
    { name: "Aurum Admin", logo: GalleryVerticalEndIcon, plan: "Enterprise" },
    { name: "Sales Team",  logo: AudioLinesIcon,         plan: "Startup"    },
    { name: "Development", logo: TerminalIcon,           plan: "Pro"        },
  ],

  navMain: [
    { title: "Dashboard",  url: "/dashboard",            icon: LayoutDashboardIcon },
    { title: "Products",   url: "/dashboard/products",   icon: PackageIcon         },
    { title: "Categories", url: "/dashboard/categories", icon: ShapesIcon          },
    { title: "Brands",     url: "/dashboard/brands",     icon: BadgeIcon           },
    { title: "Orders",     url: "/dashboard/orders",     icon: ShoppingCartIcon    },
     { title: "herobanners",     url: "/dashboard/herobanners",     icon: ShoppingCartIcon    },
    { title: "Customers",  url: "/dashboard/customers",  icon: UsersIcon           },
    { title: "Reviews",    url: "/dashboard/reviews",    icon: StarIcon            },
    { title: "Payments",   url: "/dashboard/payments",   icon: CreditCardIcon      },
    { title: "Analytics",  url: "/dashboard/analytics",  icon: BarChart3Icon       },
    { title: "Settings",   url: "/dashboard/settings",   icon: SettingsIcon        },
  ],
};

export function AppSidebar(props: React.ComponentProps<typeof Sidebar>) {
  return (
    // data-side attribute targets shadcn's CSS variables — we override them inline
    <Sidebar
      collapsible="icon"
      className="
        border-r border-zinc-800/80
        bg-zinc-950
        [&_[data-sidebar=sidebar]]:bg-zinc-950
      "
      {...props}
    >
      <SidebarHeader className="border-b text-white border-zinc-800/60 pb-0">
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>

      <SidebarContent className="py-2">
        <NavMain items={data.navMain} />
      </SidebarContent>

      <SidebarFooter className="border-t text-white border-zinc-800/60 pt-0">
        <NavUser user={data.user} />
      </SidebarFooter>

      <SidebarRail className=" hover:after:bg-zinc-700/50" />
    </Sidebar>
  );
}