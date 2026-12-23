import { Jost } from "next/font/google";
import "./globals.css";
import { Toaster } from 'react-hot-toast';

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
});
 
export const metadata = {
  title: {
    default:
      "Online Clinic – Smart Doctor Appointment & Clinic Management Platform",
    template: "%s | Online Clinic",
  },
  description:
    "A full-stack doctor appointment and clinic management platform with Patient, Doctor, and Admin dashboards, online appointment booking, secure authentication, and payment integration.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${jost.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col text-slate-900 font-sans">
         
        <main className="grow">{children}</main> 
     
        <Toaster />
        
      </body>
    </html>
  );
}