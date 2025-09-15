// pages/contact.js

import React from 'react';
import SectionHeader from "@/components/SectionHeader";
import ContactForm from "@/components/ContactForm";
import AnimatedSection from '@/components/AnimatedSection'; // scroll animation component

export default function Contact() {
  return (
    <div className="container mx-auto px-4 py-16">
      <AnimatedSection animationType="fadeInUp" delay={0.2}>
        <SectionHeader 
          title="Contact Us" // Translated from "Humse Raabta Karein"
          subtitle="Have a question? Want to give feedback? Get in touch with us." // Translated from "Koi sawal hai? Koi mashwara dena chahte hain? Humse baat karein."
          className="mb-16"
        />
      </AnimatedSection>

      {/* Contact Form Section */}
      <AnimatedSection animationType="zoomIn" delay={0.4}>
        <ContactForm />
      </AnimatedSection>

      {/* Other Contact Info / Map (Optional) */}
      <AnimatedSection animationType="fadeInUp" delay={0.6}>
        <div className="mt-20 text-center">
          <h3 className="text-4xl font-bold text-white mb-6">Our Address</h3> {/* Translated from "Hamara Pata" */}
          <p className="text-lg text-gray-400 mb-4">123 Blog Street, Digital City, Earth</p>
          <p className="text-lg text-gray-400 mb-8">Phone: +92 3XX XXXXXXX | Email: support@yourblog.com</p>
          
          {/* Google Map Embed - You can insert your actual map embed code here */}
          <div className="w-full h-80 bg-gray-800 rounded-xl overflow-hidden shadow-2xl border border-gray-700 flex items-center justify-center text-gray-500 text-xl">
            {/* <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.123456789!2d74.1234567!3d31.543210!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDQzJzA1LjAiTiA3NMKwMDknMjYuMCJF!5e0!3m2!1sen!2sus!4v1678901234567!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe> */}
            <p>Google Map Will Be Displayed Here</p> {/* Translated from "Google Map Yahan Dikhaya Jayega" */}
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}