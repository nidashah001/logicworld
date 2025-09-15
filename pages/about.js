// pages/about.js

import React from 'react';
import SectionHeader from "@/components/SectionHeader";
import AnimatedSection from '@/components/AnimatedSection'; // scroll animation component

export default function About() {
  return (
    <div className="container mx-auto px-4 py-16">
      <AnimatedSection animationType="fadeInUp" delay={0.2}>
        <SectionHeader 
          title="Our Story" // Changed from "Hamari Kahani"
          subtitle="Learn who we are and what our purpose is." // Changed from "Janiye kaun hain hum aur humara maqsad kya hai."
          className="mb-20"
        />
      </AnimatedSection>

      {/* About Us Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
        <AnimatedSection animationType="fadeIn" delay={0.4}>
          <div className="relative rounded-xl overflow-hidden shadow-2xl group">
            <img 
              src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80" 
              alt="Our Team" // Changed from "Hamari Team"
              className="w-full h-[400px] object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/70 to-transparent flex items-end p-8">
              <h3 className="text-3xl font-bold text-white leading-tight">Innovation <br/> & Creativity</h3>
            </div>
          </div>
        </AnimatedSection>
        <AnimatedSection animationType="fadeInUp" delay={0.6}>
          <div className="text-lg text-gray-300 leading-relaxed space-y-6">
            <p>
              We are a passionate team that creates valuable and excellent content for readers around the world. Our journey began with a small idea to make knowledge and information accessible to everyone.
            </p>
            <p>
              We write articles with in-depth research and analysis on various topics like technology, design, science, and lifestyle. Our aim is not just to provide information, but also to inspire and foster new thinking.
            </p>
            <p>
              We believe that every individual has the potential to learn something new. That's why we focus on content that is easy, interesting, and practical.
            </p>
          </div>
        </AnimatedSection>
      </div>

      {/* Our Mission Section */}
      <AnimatedSection animationType="fadeInUp" delay={0.8}>
        <SectionHeader 
          title="Our Mission" // Changed from "Hamara Maqsad"
          subtitle="To enlighten the world through knowledge and inspiration." // Changed from "Ilm aur ilham ke zariye dunia ko roshan karna."
          className="mb-16"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-700 hover:shadow-2xl transition-shadow duration-300">
            <h4 className="text-2xl font-bold text-blue-400 mb-4">Quality Content</h4>
            <p className="text-gray-400">To deliver the best and verified information to you.</p> {/* Changed from "Sabse behtareen aur verified malumat ko aap tak pohanchana." */}
          </div>
          <div className="bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-700 hover:shadow-2xl transition-shadow duration-300">
            <h4 className="text-2xl font-bold text-purple-400 mb-4">Innovation</h4>
            <p className="text-gray-400">To encourage new ways of thinking and solving problems.</p> {/* Changed from "Naye tareeqon se sochne aur mushkilat ka hal nikalne ki targheeb dena." */}
          </div>
          <div className="bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-700 hover:shadow-2xl transition-shadow duration-300">
            <h4 className="text-2xl font-bold text-pink-400 mb-4">Community</h4>
            <p className="text-gray-400">To build a community where everyone can learn and share.</p> {/* Changed from "Ek aisi community banana jahan har koi seekh sake aur share kar sake." */}
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}