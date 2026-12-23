
import AppointmentBooking from '@/components/AppointmentBooking';
import FeaturedAppointment from '@/components/FeaturedDoctors';
import Features from '@/components/Features';
import DoctorsTime from '@/components/DoctorsTimeTable';
import Hero from '@/components/Hero';
import Testimonial from '@/components/Testimonial';
import About from '@/components/About';
import Cta from '@/components/Cta';
import DoctorsTimeTable from "@/components/DoctorsTimeTable";
import Blog from "@/components/Blog";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen"> 
      <Hero />
      <Cta></Cta>
      <About></About>
      <Features />
       <FeaturedAppointment></FeaturedAppointment> 
      <DoctorsTimeTable />
     
      <Testimonial></Testimonial>
      
      <AppointmentBooking></AppointmentBooking>
      <Blog></Blog> 
    </div>
  );
}
