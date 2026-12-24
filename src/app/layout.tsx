import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ahmed Temimi — Junior QA Analyst & Full-Stack Developer",
  description:
    "Montréal-based Junior QA Analyst / Manual Software Tester and Junior Full-Stack Developer. Manual testing, Postman API testing, TypeScript, C#/.NET. Bilingual French/English.",
  openGraph: {
    title: "Ahmed Temimi — Junior QA Analyst & Full-Stack Developer",
    description:
      "Manual QA, API testing with Postman, and full-stack development. Montréal, Québec. Bilingual FR/EN.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})()`,
          }}
        />
      </head>
      <body className="bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100">{children}</body>
    </html>
  );
}
