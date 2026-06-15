// // "use client"

// // import {
// //   Collapsible,
// //   CollapsibleContent,
// //   CollapsibleTrigger,
// // } from "@/components/ui/collapsible"
// // import {
// //   SidebarGroup,
// //   SidebarGroupLabel,
// //   SidebarMenu,
// //   SidebarMenuButton,
// //   SidebarMenuItem,
// //   SidebarMenuSub,
// //   SidebarMenuSubButton,
// //   SidebarMenuSubItem,
// // } from "@/components/ui/sidebar"
// // import { ChevronRightIcon } from "lucide-react"

// // export function NavMain({
// //   items,
// // }: {
// //   items: {
// //     title: string
// //     url: string
// //     icon?: React.ReactNode
// //     isActive?: boolean
// //     items?: {
// //       title: string
// //       url: string
// //     }[]
// //   }[]
// // }) {
// //   return (
// //     <SidebarGroup>
// //       <SidebarGroupLabel>Platform</SidebarGroupLabel>
// //       <SidebarMenu>
// //         {items.map((item) => (
// //           <Collapsible
// //             key={item.title}
// //             asChild
// //             defaultOpen={item.isActive}
// //             className="group/collapsible"
// //           >
// //             <SidebarMenuItem>
// //               <CollapsibleTrigger asChild>
// //                 <SidebarMenuButton tooltip={item.title}>
// //                   {item.icon}
// //                   <span>{item.title}</span>
// //                   <ChevronRightIcon className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
// //                 </SidebarMenuButton>
// //               </CollapsibleTrigger>
// //               <CollapsibleContent>
// //                 <SidebarMenuSub>
// //                   {item.items?.map((subItem) => (
// //                     <SidebarMenuSubItem key={subItem.title}>
// //                       <SidebarMenuSubButton asChild>
// //                         <a href={subItem.url}>
// //                           <span>{subItem.title}</span>
// //                         </a>
// //                       </SidebarMenuSubButton>
// //                     </SidebarMenuSubItem>
// //                   ))}
// //                 </SidebarMenuSub>
// //               </CollapsibleContent>
// //             </SidebarMenuItem>
// //           </Collapsible>
// //         ))}
// //       </SidebarMenu>
// //     </SidebarGroup>
// //   )
// // }
// "use client";

// import {
//   Collapsible,
//   CollapsibleContent,
//   CollapsibleTrigger,
// } from "@/components/ui/collapsible";

// import {
//   SidebarGroup,
//   SidebarGroupLabel,
//   SidebarMenu,
//   SidebarMenuButton,
//   SidebarMenuItem,
//   SidebarMenuSub,
//   SidebarMenuSubButton,
//   SidebarMenuSubItem,
// } from "@/components/ui/sidebar";

// import { ChevronRightIcon } from "lucide-react";

// export function NavMain({
//   items,
// }: {
//   items: {
//     title: string;
//     url: string;
//     icon?: React.ElementType;
//     isActive?: boolean;
//     items?: {
//       title: string;
//       url: string;
//     }[];
//   }[];
// }) {
//   return (
//     <SidebarGroup>
//       <SidebarGroupLabel>
//         Platform
//       </SidebarGroupLabel>

//       <SidebarMenu>
//         {items.map((item) => (
//           <Collapsible
//             key={item.title}
//             asChild
//             defaultOpen={item.isActive}
//             className="group/collapsible"
//           >
//             <SidebarMenuItem>
//               <CollapsibleTrigger asChild>
//                 <SidebarMenuButton tooltip={item.title}>
                  
//                   {/* FIXED ICON */}
//                   {item.icon && (
//                     <item.icon className="size-4" />
//                   )}

//                   <span>{item.title}</span>

//                   {item.items?.length ? (
//                     <ChevronRightIcon
//                       className="
//                         ml-auto transition-transform
//                         duration-200
//                         group-data-[state=open]/collapsible:rotate-90
//                       "
//                     />
//                   ) : null}
//                 </SidebarMenuButton>
//               </CollapsibleTrigger>

//               {item.items?.length ? (
//                 <CollapsibleContent>
//                   <SidebarMenuSub>
//                     {item.items.map((subItem) => (
//                       <SidebarMenuSubItem
//                         key={subItem.title}
//                       >
//                         <SidebarMenuSubButton asChild>
//                           <a href={subItem.url}>
//                             <span>
//                               {subItem.title}
//                             </span>
//                           </a>
//                         </SidebarMenuSubButton>
//                       </SidebarMenuSubItem>
//                     ))}
//                   </SidebarMenuSub>
//                 </CollapsibleContent>
//               ) : null}
//             </SidebarMenuItem>
//           </Collapsible>
//         ))}
//       </SidebarMenu>
//     </SidebarGroup>
//   );
// }
"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";

import { ChevronRightIcon } from "lucide-react";

interface NavItem {
  title: string;
  url: string;
  icon?: React.ElementType;
  isActive?: boolean;
  items?: { title: string; url: string }[];
}

export function NavMain({ items }: { items: NavItem[] }) {
  const pathname = usePathname();

  const isActive = (url: string) =>
    url === "/dashboard"
      ? pathname === "/dashboard"
      : pathname === url || pathname.startsWith(url + "/");

  return (
    <SidebarGroup className="px-2">
      {/* Group label */}
      <SidebarGroupLabel className="
        mb-1 px-2
        text-[10px] font-semibold uppercase tracking-widest
        text-zinc-600
      ">
        Platform
      </SidebarGroupLabel>

      <SidebarMenu className="gap-0.5">
        {items.map((item) => {
          const active = isActive(item.url);
          const hasChildren = !!item.items?.length;

          return (
            <Collapsible
              key={item.title}
              asChild
              defaultOpen={item.isActive || active}
              className="group/collapsible"
            >
              <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                  {hasChildren ? (
                    /* Item WITH sub-items — collapsible trigger only */
                    <SidebarMenuButton
                      tooltip={item.title}
                      className={`
                        group/btn relative flex items-center gap-2.5
                        rounded-lg px-3 py-2 text-sm font-medium
                        transition-all duration-150 cursor-pointer
                        ${active
                          ? "bg-amber-500/10 text-amber-400"
                          : "text-zinc-200 hover:bg-zinc-800/60 hover:text-zinc-100"
                        }
                      `}
                    >
                      {/* Active indicator bar */}
                      {active && (
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-0.5 rounded-full bg-amber-500" />
                      )}

                      {item.icon && (
                        <item.icon
                          className={`size-4 shrink-0 transition-colors ${
                            active ? "text-amber-400" : "text-zinc-500 group-hover/btn:text-zinc-300"
                          }`}
                        />
                      )}

                      <span className="truncate">{item.title}</span>

                      <ChevronRightIcon
                        className="
                          ml-auto size-3.5 shrink-0
                          text-zinc-600
                          transition-transform duration-200
                          group-data-[state=open]/collapsible:rotate-90
                        "
                      />
                    </SidebarMenuButton>
                  ) : (
                    /* Item WITHOUT sub-items — render as a real <Link> */
                    <Link href={item.url} className="block">
                      <SidebarMenuButton
                        tooltip={item.title}
                        isActive={active}
                        className={`
                          group/btn relative flex w-full items-center gap-2.5
                          rounded-lg px-3 py-2 text-sm font-medium
                          transition-all duration-150 cursor-pointer
                          ${active
                            ? "bg-amber-500/10 text-amber-400"
                            : "text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-100"
                          }
                        `}
                      >
                        {/* Active indicator bar */}
                        {active && (
                          <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-0.5 rounded-full bg-amber-500" />
                        )}

                        {item.icon && (
                          <item.icon
                            className={`size-4 shrink-0 transition-colors ${
                              active ? "text-amber-400" : "text-zinc-500 group-hover/btn:text-zinc-300"
                            }`}
                          />
                        )}

                        <span className="truncate">{item.title}</span>
                      </SidebarMenuButton>
                    </Link>
                  )}
                </CollapsibleTrigger>

                {/* Sub-items */}
                {hasChildren && (
                  <CollapsibleContent>
                    <SidebarMenuSub className="ml-6 border-l border-zinc-800/80 pl-3 mt-0.5 gap-0.5">
                      {item.items!.map((sub) => {
                        const subActive = pathname === sub.url;
                        return (
                          <SidebarMenuSubItem key={sub.title}>
                            <SidebarMenuSubButton asChild>
                              <Link
                                href={sub.url}
                                className={`
                                  flex items-center py-1.5 text-xs font-medium
                                  rounded-md px-2 transition-colors
                                  ${subActive
                                    ? "text-amber-400"
                                    : "text-zinc-500 hover:text-zinc-200"
                                  }
                                `}
                              >
                                {sub.title}
                              </Link>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        );
                      })}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                )}
              </SidebarMenuItem>
            </Collapsible>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}