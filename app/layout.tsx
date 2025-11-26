import { ConfigProvider, theme } from "antd";
import "antd/dist/reset.css";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Megabite1997 | Full-Stack Developer Portfolio",
  description:
    "Full-stack developer specializing in React, Next.js, Node.js, Golang, and AWS infrastructure.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-400 antialiased">
        <ConfigProvider
          theme={{
            algorithm: theme.darkAlgorithm,
            token: {
              colorPrimary: "#22c55e",
              borderRadius: 8,
              fontFamily:
                "system-ui, -apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif",
            },
          }}
        >
          {children}
        </ConfigProvider>
      </body>
    </html>
  );
}
