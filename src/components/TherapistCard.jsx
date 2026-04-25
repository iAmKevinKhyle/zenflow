import { Star, MapPin, Clock } from 'lucide-react';
import { useState } from 'react';

import logo from '../assets/zenflow.svg';
import { Link } from 'react-router-dom';

const TherapistCard = ({ therapist }) => {
  const [imgSrc, setImgSrc] = useState(therapist.image || logo);

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-teal-50 overflow-hidden group">
      {/* Image Section */}
      <div className="relative h-48 bg-gray-200">
        <img 
          src={imgSrc} 
          alt={therapist.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={() => setImgSrc(logo)}
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 text-sm font-bold text-teal-700">
          <Star size={14} className="fill-teal-700" />
          {therapist.rating}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5">
        <div className="mb-1">
          <h3 className="text-lg font-bold text-gray-800">{therapist.name}</h3>
          <p className="text-teal-600 text-sm font-medium">{therapist.specialty}</p>
        </div>

        <div className="space-y-2 mt-4">
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <Clock size={16} />
            <span>{therapist.experience} years experience</span>
          </div>
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <MapPin size={16} />
            <span>{therapist.location}</span>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div>
            <span className="text-xs text-gray-400 block uppercase tracking-wider">Starting at</span>
            <span className="text-xl font-bold text-gray-900">₱{therapist.price}</span>
          </div>
          <Link to={`/therapist/${ therapist.id }`} className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-xl text-sm font-semibold transition">
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TherapistCard;