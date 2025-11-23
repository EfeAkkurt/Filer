import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

// Primary Font - Inter
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Filer | Instant AI Meeting Dossiers",
  description: "Prepare for any meeting in 30 seconds with IBM watsonx powered dossiers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased min-h-screen flex flex-col bg-primary-cream text-primary-navy`}>
        {/* Navigation Component will be injected here */}
        <main className="flex-grow">
          {children}
        </main>
        {/* Footer Component will be injected here */}
        
        {/* Watson AI Chat Configuration */}
        <div id="root" />
        <Script id="watson-config" strategy="afterInteractive">
          {`
            window.wxOConfiguration = {
              orchestrationID: "${process.env.NEXT_PUBLIC_WXO_ORCHESTRATION_ID}",
              hostURL: "${process.env.NEXT_PUBLIC_WXO_HOST_URL}",
              rootElementID: "root",
              deploymentPlatform: "ibmcloud",
              crn: "${process.env.NEXT_PUBLIC_WXO_CRN}",
              chatOptions: {
                agentId: "${process.env.NEXT_PUBLIC_WXO_AGENT_ID}",
                agentEnvironmentId: "${process.env.NEXT_PUBLIC_WXO_AGENT_ENV_ID}",
              }
            };
          `}
        </Script>
        <Script
          src={`${process.env.NEXT_PUBLIC_WXO_HOST_URL}wxochat/wxoLoader.js?embed=true`}
          strategy="lazyOnload"
        />
        <Script id="watson-init" strategy="lazyOnload">
          {`
            if (typeof wxoLoader !== 'undefined') {
              wxoLoader.init();
            } else {
              setTimeout(function() {
                if (typeof wxoLoader !== 'undefined') {
                  wxoLoader.init();
                }
              }, 1000);
            }
          `}
        </Script>
      </body>
    </html>
  );
}
