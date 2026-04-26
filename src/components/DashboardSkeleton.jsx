import React from 'react'
import Skeleton from './Skeleton';
import SkeletonText from './SkeletonText';

const DashboardSkeleton = () => {
  return (
    <div className="bg-gray-50 min-h-screen pb-20 animate-pulse">
      
      {/* 1. STATUS BAR */}
      <div className="bg-gray-800 text-white pt-16 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="space-y-2">
              <Skeleton className="h-3 w-32 bg-white/20" />
              <Skeleton className="h-10 w-64 bg-white/20" />
            </div>

            <Skeleton className="h-12 w-48 rounded-2xl bg-white/20" />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
            {[1,2,3,4].map(i => (
              <div key={i} className="bg-white/5 border border-white/10 p-4 rounded-2xl space-y-2">
                <Skeleton className="h-3 w-20 bg-white/20" />
                <Skeleton className="h-6 w-16 bg-white/20" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="max-w-7xl mx-auto px-6 -mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <Skeleton className="h-6 w-40" />
              <Skeleton className="h-6 w-20 rounded-full" />
            </div>

            {/* Appointment list */}
            <div className="space-y-4">
              {[1,2,3].map(i => (
                <div key={i} className="p-4 border border-gray-100 rounded-2xl flex justify-between items-center">
                  <div className="space-y-2 w-full">
                    <Skeleton className="h-4 w-40" />
                    <Skeleton className="h-3 w-32" />
                  </div>
                  <Skeleton className="h-8 w-20 rounded-xl" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-6">
          
          {/* Wallet */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 space-y-6">
            <Skeleton className="h-5 w-40" />
            
            <div className="space-y-2">
              <Skeleton className="h-3 w-32" />
              <Skeleton className="h-8 w-40" />
            </div>

            <Skeleton className="h-12 w-full rounded-2xl" />
          </div>

          {/* Reminder */}
          <div className="bg-orange-50 rounded-3xl p-6 border border-orange-100 space-y-3">
            <Skeleton className="h-4 w-24" />
            <SkeletonText lines={2} />
          </div>

        </div>
      </div>
    </div>
  );
};

export default DashboardSkeleton