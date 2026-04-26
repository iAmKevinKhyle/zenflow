import React from 'react';
import { Heart, Users, ShieldCheck, Leaf } from 'lucide-react';
import ValuesGrid from '../../components/ValuesGrid';

const About = () => {
  const VALUES = [
    {
      icon: <Heart className="text-teal-600" size={32} />,
      title: "Wellness First",
      desc: "Our primary goal is your physical and mental well-being. We believe relaxation is a necessity, not a luxury."
    },
    {
      icon: <ShieldCheck className="text-teal-600" size={32} />,
      title: "Verified Professionals",
      desc: "Every therapist on ZenFlow undergoes a rigorous background check and skills assessment."
    },
    {
      icon: <Users className="text-teal-600" size={32} />,
      title: "Community Driven",
      desc: "We support local therapists by providing them with a platform to reach clients safely and efficiently."
    },
    {
      icon: <Leaf className="text-teal-600" size={32} />,
      title: "Natural Peace",
      desc: "We encourage the use of organic oils and sustainable practices in every session."
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-soft py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
            We bring the <span className="text-teal-600">Spa Experience</span> to your doorstep.
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            ZenFlow started with a simple idea: relaxation shouldn't be stressful. 
            No more driving through traffic or waiting in lobbies. We connect you with 
            expert therapists so you can find your peace in the comfort of your own home.
          </p>
        </div>
      </section>

      {/* Our Mission / Image Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <img 
              src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=800" 
              alt="Massage therapy session" 
              className="rounded-3xl shadow-2xl"
            />
          </div>
          <div className="flex-1 space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
            <p className="text-gray-600 text-lg">
              To empower professional massage therapists while providing accessible, 
              high-quality wellness services to everyone, anywhere.
            </p>
            <div className="pt-4 border-t border-gray-100">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center text-teal-700 font-bold">100+</div>
                <p className="font-semibold text-gray-800 text-lg text-sm">Professional Therapists</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center text-teal-700 font-bold">5k+</div>
                <p className="font-semibold text-gray-800 text-lg text-sm">Happy Sessions Delivered</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-16">The ZenFlow Way</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {VALUES.map((value, index) => (
              <ValuesGrid key={index} value={value} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;