import type { Metadata } from "next";
import "@/styles/globals.css";
import { ThemeProvider } from "@/components/provider/theme-provider";
import { MainSidebar } from "@/components/layouts/main-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { SiteHeader } from "@/components/layouts/site-header";
import { Player } from "@/components/layouts/player";

export const metadata: Metadata = {
  title: "Red Cloud",
  description: "Music app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SidebarProvider>
            <div className="flex h-screen w-full">
              <MainSidebar className="border-none" />
              <div className="flex flex-col flex-1 overflow-hidden">
                <SiteHeader />
                <SidebarInset className="flex-1 m-1 rounded-2xl border overflow-y-auto">
                  {children}
                </SidebarInset>
                <Player/>
              </div>
            </div>
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
