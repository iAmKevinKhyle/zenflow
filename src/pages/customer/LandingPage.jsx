import React, { useEffect, useState } from "react";
import { Sparkles, Calendar, ShieldCheck, CreditCard } from "lucide-react";
import TherapistCard from "../../components/TherapistCard";

// Mock Data
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { Link } from "react-router-dom";
import Loading from "../../components/Loading";
import { fetchTopTherapist } from "../../services/customerService";

const LandingPage = () => {
  const [therapists, setTherapists] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTherapists = async () => {
      try {
        const data = await fetchTopTherapist();
        console.log(data);
        

        setTherapists(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadTherapists();
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative py-20 px-6 bg-linear-to-b from-soft to-white">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <span className="inline-block px-4 py-1.5 bg-teal-100 text-teal-700 rounded-full text-sm font-bold mb-6">
              ✨ Best Home Spa Service in Town
            </span>
            <h1 className="text-5xl lg:text-6xl font-black text-gray-900 leading-tight mb-6">
              Relaxation Brought <br />
              <span className="text-teal-600 font-serif italic text-6xl">
                Directly to You
              </span>
            </h1>
            <p className="text-lg text-gray-600 mb-10 max-w-lg mx-auto lg:mx-0">
              Book certified massage therapists and premium spa treatments. No
              traffic, no waiting—just pure bliss at home.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                to={"/catalog"}
                className="bg-teal-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-teal-700 shadow-xl shadow-teal-100 transition"
              >
                Book a Session
              </Link>
              {/* <Link to={"/services"} className="bg-white border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-200 transition">
                View All Services
              </Link> */}
            </div>
          </div>

          <div className="flex-1 relative">
            <div className="absolute -inset-4 bg-teal-200 blur-3xl opacity-20 rounded-full"></div>
            <img
              src="/cover.png"
              alt="Relaxation"
              className="rounded-[2.5rem] shadow-2xl relative z-10 border-8 border-white"
            />
          </div>
        </div>
      </section>

      {/* 2. FEATURES / HOW IT WORKS */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 mx-auto mb-6">
                <Calendar size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">Easy Booking</h3>
              <p className="text-gray-500">
                Pick your preferred date, time, and therapist in seconds.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 mx-auto mb-6">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">Verified Pros</h3>
              <p className="text-gray-500">
                All our therapists undergo strict background checks and
                training.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 mx-auto mb-6">
                <CreditCard size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">Secure Payment</h3>
              <p className="text-gray-500">
                Cashless and secure transactions for your peace of mind.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED THERAPISTS */}
      <section className="py-20 px-6 bg-soft/50">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">
                Top Rated Therapists
              </h2>
              <p className="text-gray-600 mt-2">
                The most requested specialists this month.
              </p>
            </div>
            <Link
              to={"/catalog"}
              className="text-teal-600 font-bold hover:underline"
            >
              See all →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {therapists.map((therapist) => (
              <TherapistCard key={therapist._id} therapist={therapist} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
