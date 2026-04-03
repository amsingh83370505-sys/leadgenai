"use client";

import Link from "next/link";
import { Building, LayoutDashboard, Users, BarChart, Settings, Home, X, Bot, Network } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Sidebar({ isOpen, setIsOpen }: { isOpen: boolean, setIsOpen: (val: boolean) => void }) {
  const pathname = usePathname();
  
  const routes = [
    { name: "Overview", path: "/dashboard", icon: LayoutDashboard },
    { name: "Lead Pipeline", path: "/dashboard/leads", icon: Users },
    { name: "AI Agents", path: "/dashboard/agents", icon: Bot },
    { name: "Workflows", path: "/dashboard/workflows", icon: Network },
    { name: "Analytics", path: "/dashboard/analytics", icon: BarChart },
    { name: "Settings", path: "/dashboard/settings", icon: Settings },
  ];

  return (
    <>
      <div className={`${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 fixed md:relative z-50 flex h-screen w-64 flex-col bg-background border-r border-border shadow-xl md:shadow-none transition-transform duration-300 ease-in-out`}>
        <div className="flex h-16 items-center justify-between px-6 border-b border-border">
          <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
            <div className="h-7 w-7 bg-foreground text-background flex items-center justify-center rounded pl-0.5">
              <Building className="h-4 w-4" />
            </div>
            <span className="font-semibold text-sm text-foreground">Acme Corp</span>
          </div>
          <button onClick={() => setIsOpen(false)} className="md:hidden text-neutral-500 hover:text-foreground">
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <nav className="flex-1 space-y-1.5 px-4 py-6 overflow-y-auto">
          <div className="text-xs font-semibold text-neutral-400 mb-3 px-2 uppercase tracking-wider">Workspace</div>
          {routes.map((route) => {
             const isActive = pathname === route.path || (pathname?.startsWith(route.path) && route.path !== '/dashboard');
             return (
               <Link
                 key={route.name}
                 href={route.path}
                 onClick={() => setIsOpen(false)}
                 className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                   isActive ? "bg-neutral-100 dark:bg-neutral-800 text-foreground" : "text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-foreground"
                 }`}
               >
                 <route.icon className={`h-4 w-4 ${isActive ? 'text-foreground' : 'text-neutral-400'}`} />
                 {route.name}
               </Link>
             );
          })}
        </nav>
        
        <div className="p-4 border-t border-border">
           <div className="flex items-center gap-3 px-2 py-2 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer transition-colors">
             <div className="h-8 w-8 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center text-sm font-bold border border-blue-500/20">JD</div>
             <div className="flex-1 min-w-0">
               <p className="text-sm font-medium text-foreground truncate">John Doe</p>
               <p className="text-xs text-neutral-500 truncate">john@acmecorp.com</p>
             </div>
           </div>
        </div>
      </div>
      
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden" 
          onClick={() => setIsOpen(false)} 
        />
      )}
    </>
  );
}
