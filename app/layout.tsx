import "./globals.css";
import Navbar from './src/components/Navbar';
import Footer from './src/components/Footer';
import ScriptInit from "./src/components/ScriptInit";

export const metadata = {
  title: "WholCure MedHIPPA | Premium Medical Billing & RCM Solutions — Karachi",
  description:
    "WholCure MedHIPPA delivers world-class Medical Billing, Revenue Cycle Management, and Healthcare IT solutions from Karachi. 90% AR recovery rate. HIPAA & HITECH compliant.",
  keywords: [
    "medical billing",
    "revenue cycle management",
    "HIPAA",
    "RCM",
    "AR recovery",
    "medical coding",
    "credentialing",
    "Karachi",
  ],
  authors: [{ name: "WholCure MedHIPPA" }],
};

// TS TYPE FIX HERE ⬇️
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* FontAwesome Icons */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css"
        />
      </head>
      <body>
        <div className="noise-overlay"></div>

        {/* Global Navbar */}
        <Navbar />

        {/* Dynamic Page Content */}
        {children}

        {/* Global Footer */}
        <Footer />

        {/* Global Scripts Initializer */}
        <ScriptInit />
      </body>
    </html>
  );
}