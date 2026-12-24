import { Jost } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { MainNavbar } from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GoogleOAuthProvider } from "@react-oauth/google";

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
});

export const metadata = {
  title: {
    default: "Online Clinic | Smart Doctor Appointment",
    template: "%s | Online Clinic",
  },
  description:
    "Book doctor appointments online and manage your healthcare with Online Clinic.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${jost.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col text-slate-900 font-sans">
        <GoogleOAuthProvider
          clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || ""}
        >
          <MainNavbar />

          <main className="grow">{children}</main>

          <Footer />

          <Toaster />
        </GoogleOAuthProvider>
      </body>
    </html>
  );
}
