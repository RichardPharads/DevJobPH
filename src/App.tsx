import React, { useState } from 'react';
import useFetchData from './hooks/useFetchData';
import JobCard from './components/JobCard';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import search from '../src/images/search.png'

const App: React.FC = () => {
  const [searchTerm , setSearchTerm ] = useState('React developer')
  const { data, loading, error, refetch } = useFetchData(searchTerm);




  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={refetch} />;
  }

  return (
    <div className="app">
      <div className='flex flex-col m-20'>
      <form onSubmit={e => {e.preventDefault() ; refetch()}}>
        <div className='flex border items-center py-1 px-8 border-gray rounded w-fit'>
        <input className="text-black/60 px-4 py-2 rounded focus:border-none focus:outline-none focus:ring-0"  type="text" onChange={(e) => setSearchTerm(e.target.value)} value={searchTerm}/>
        <button type='submit' className='w-[20px] h-[20px]'>
          <img className='w-full h-full' src={search} alt='search' />
        </button>
        </div>
      </form>


      <header className="app-header">
        <h1 className='text-5xl my-10'>{searchTerm} Jobs</h1>
        <button  onClick={refetch} className="border py-2 px-8 rounded bg-blue-500 text-white hover:bg-blue-500/70 duration-700">
          Refresh Jobs
        </button>
      </header>
      </div>
      
      <main className="jobs-container">
        {data.length === 0 ? (
          <div className="no-jobs">
            <p>No jobs found. Try refreshing or check back later.</p>
          </div>
        ) : (
          <div className="flex flex-wrap gap-10 justify-center mt-10">
            {data.map((job, index) => (
              <JobCard key={index} job={job} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default App;