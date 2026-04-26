import React from 'react'
import Skeleton from "./Skeleton"
import SkeletonText from './SkeletonText';
import SkeletonAvatar from './SkeletonAvatar';
import SkeletonButton from './SkeletonButton';

const BookingDetailsSkeleton = () => {
  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 py-6 px-6">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Skeleton className="w-10 h-10 rounded-full" />
          <Skeleton className="h-5 w-40" />
          <div className="w-10" />
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-8 space-y-6">
        {/* Status */}
        <Skeleton className="rounded-3xl p-8 h-28" />

        {/* Therapist */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4 mb-6">
            <SkeletonAvatar className="w-16 h-16" />
            <div className="flex-1">
              <SkeletonText lines={2} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <SkeletonButton />
            <SkeletonButton />
          </div>
        </div>

        {/* Details */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 space-y-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex gap-4">
              <Skeleton className="w-10 h-10 rounded-xl" />
              <div className="flex-1">
                <SkeletonText lines={2} />
              </div>
            </div>
          ))}
        </div>

        <SkeletonButton />
      </div>
    </div>
  );
};

export default BookingDetailsSkeleton;