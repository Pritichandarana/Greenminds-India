import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Green Minds India | ESG & Sustainability Consultants",
  description: "Environmental & Sustainability Consultants in Gujarat. Green Minds India delivers ESG advisory, GPCB approvals, BRSR reporting, Carbon Footprint Assessment, CBAM compliance, and EcoVadis consulting.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
        <Script
          id="hydration-cleaner"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const clean = (el) => {
                  if (el && el.removeAttribute) {
                    el.removeAttribute('bis_skin_checked');
                    el.removeAttribute('bis_status');
                  }
                };
                if (typeof document !== 'undefined') {
                  document.querySelectorAll('[bis_skin_checked], [bis_status]').forEach(clean);
                  const observer = new MutationObserver((mutations) => {
                    mutations.forEach((m) => {
                      if (m.type === 'attributes' && m.target && m.target.removeAttribute) {
                        m.target.removeAttribute('bis_skin_checked');
                        m.target.removeAttribute('bis_status');
                      }
                      if (m.type === 'childList') {
                        m.addedNodes.forEach((n) => {
                          if (n.nodeType === 1) {
                            clean(n);
                            if (n.querySelectorAll) {
                              n.querySelectorAll('[bis_skin_checked], [bis_status]').forEach(clean);
                            }
                          }
                        });
                      }
                    });
                  });
                  observer.observe(document.documentElement, {
                    attributes: true,
                    childList: true,
                    subtree: true,
                    attributeFilter: ['bis_skin_checked', 'bis_status']
                  });
                }
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}
