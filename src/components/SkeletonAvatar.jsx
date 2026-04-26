import React from 'react'
import Skeleton from './Skeleton';

const SkeletonAvatar = ({ className = "" }) => {
  return <Skeleton className={`rounded-2xl ${className}`} />;
};

export default SkeletonAvatar