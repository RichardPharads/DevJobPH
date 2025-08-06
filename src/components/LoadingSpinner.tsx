import React from 'react';
import loadingAssests from '../assets/loading.gif'
const LoadingSpinner: React.FC = () => {
  return (
    <div className="w-full h-lvh flex justify-center items-center">

      <div className=''>
        <h2 className='text-5xl font-semibold'>Searching for job</h2>
        <p className='text-black/60 text-md mt-2'>Please wait it may take a while</p>
        <img src={loadingAssests} className='w-[300px] h-[300px] z-0 mt-3' alt="" />
      </div>
      
    </div>
  );
};

export default LoadingSpinner; 