import { Bell, Search, Menu } from "lucide-react";

export default function Topbar({ setIsSidebarOpen }: { setIsSidebarOpen: (val: boolean) => void }) {
  return (
    <div className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-background px-4 md:px-8">
      <div className="flex items-center gap-4 text-neutral-500 w-full max-w-md">
        <button 
          className="md:hidden p-2 -ml-2 text-foreground rounded-md transition" 
          onClick={() => setIsSidebarOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="hidden sm:flex items-center gap-2 w-full px-3 py-1.5 rounded-md border border-border bg-neutral-50 dark:bg-neutral-900/50">
           <Search className="h-4 w-4 text-neutral-400" />
           <input
             type="text"
             placeholder="Search workflows, leads..."
             className="w-full bg-transparent text-sm text-foreground placeholder-neutral-500 focus:outline-none focus:ring-0"
           />
        </div>
      </div>
      
      <div className="flex items-center gap-4 md:gap-6">
        <button className="relative text-neutral-400 hover:text-foreground transition p-2">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-foreground ring-2 ring-background"></span>
        </button>
      </div>
    </div>
  );
}
