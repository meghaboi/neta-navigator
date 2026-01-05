import React from 'react';
import { PoliticianProfile } from '../types';
import { MapPin, Briefcase, GraduationCap, Users } from 'lucide-react';

interface ProfileCardProps {
  profile: PoliticianProfile;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ profile }) => {
  // Generate a consistent placeholder color based on the name
  const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
      <div className="bg-gradient-to-r from-brand-900 to-brand-700 h-24"></div>
      <div className="px-6 pb-6 relative">
        <div className="flex flex-col sm:flex-row items-start sm:items-end -mt-12 mb-4 gap-4">
          <div className="w-24 h-24 rounded-full bg-white p-1 shadow-md">
            <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center text-xl font-bold text-gray-500 overflow-hidden">
               {/* Using a generic placeholder service that is safe */}
               <img 
                 src={`https://ui-avatars.com/api/?name=${encodeURIComponent(profile.name)}&background=random&size=128`} 
                 alt={profile.name} 
                 className="w-full h-full object-cover"
               />
            </div>
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900">{profile.name}</h2>
            <div className="flex flex-wrap gap-2 mt-1">
              <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-semibold">{profile.party}</span>
              <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full font-medium">{profile.role}</span>
            </div>
          </div>
        </div>

        <p className="text-gray-600 mb-6 leading-relaxed text-sm">
          {profile.bio}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-700">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Constituency</p>
              <p className="font-medium">{profile.constituency}, {profile.state}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-gray-400" />
             <div>
              <p className="text-xs text-gray-500">Experience</p>
              <p className="font-medium">{profile.age} Years Old</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-gray-400" />
             <div>
              <p className="text-xs text-gray-500">Education</p>
              <p className="font-medium">{profile.education}</p>
            </div>
          </div>
           <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-gray-400" />
             <div>
              <p className="text-xs text-gray-500">Social</p>
              <div className="flex gap-2">
                 {profile.social_handles.twitter && <span className="text-blue-400 font-medium">Twitter</span>}
                 {profile.social_handles.facebook && <span className="text-blue-600 font-medium">Facebook</span>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;