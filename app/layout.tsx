// app/layout.tsx
import "@/app/globals.css";
import { Toaster } from "sonner";
import OpAIWidget from "@/components/OpAIWidget"; // <--- Leta hapa widget yetu mpya

export const metadata = {
  title: "OpenClass Africa",
  description: "Learn Future Skills",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#0f2916]">
        {children}
        
        {/* OP-AI Floating Widget */}
        <OpAIWidget />
       
        {/* Sonner Alerts */}
        <Toaster richColors position="top-center" theme="dark" />
      </body>
    </html>
  );
}