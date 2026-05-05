import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TestBank — Digital Banking",
  description: "TestBank prototype: secure mobile banking, made simple.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem('testbank-theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored || (prefersDark ? 'dark' : 'light');
    if (theme === 'dark') document.documentElement.classList.add('dark');
  } catch (_) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-body bg-surface-container text-on-surface antialiased min-h-screen">
        <div className="mx-auto bg-background min-h-screen w-full max-w-[420px] shadow-card border-x border-border-light/30 relative">
          {children}
        </div>
      </body>
    </html>
  );
}
