import { Jost } from "next/font/google";
import "./globals.css";
import { Toaster } from 'react-hot-toast';
import { MainNavbar } from "@/components/Navbar";
import Footer from "@/components/Footer";

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
});
 
export const metadata = {
  title: {
    default:
      "Online Clinic | Smart Doctor Appointment",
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
             <MainNavbar />
        <main className="grow">{children}</main> 
        <Footer></Footer>
     
        <Toaster />
        
      </body>
    </html>
  );
}