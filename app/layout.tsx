import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Content Calendar Gap Finder – Find Gaps in Your Social Media Schedule",
  description: "Analyze your posting patterns across platforms, identify missed optimal times, and get AI-powered suggestions to improve your content calendar."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="fde9f975-c547-4575-b7d3-d64d1e071cfe"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
