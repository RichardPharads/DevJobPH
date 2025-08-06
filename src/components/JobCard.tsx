import React from 'react';

interface JobData {
  job_title?: string;
  employer_name?: string;
  job_country?: string;
  job_description?: string;
  job_employment_type?: string;
  job_apply_link?: string;
  job_posted_at_datetime_utc?: string;
}

interface JobCardProps {
  job: JobData;
}

const JobCard: React.FC<JobCardProps> = ({ job }) => {
  const formatDate = (dateString?: string) => {
    if (!dateString) return 'Date not available';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const truncateDescription = (description?: string, maxLength: number = 150) => {
    if (!description) return 'No description available';
    return description.length > maxLength 
      ? `${description.substring(0, maxLength)}...` 
      : description;
  };

  return (
    <div className="bg-white/20 w-[430px] shadow-lg rounded-xl p-10 mb-6 flex flex-col gap-4 border border-gray-100 hover:shadow-2xl transition-shadow duration-200 ">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 className="text-lg font-bold text-gray-800">{job.job_title || 'Title not available'}</h3>
          <span className="text-sm text-gray-500">{job.employer_name || 'Company not available'}</span>
        </div>
        <span className="inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mt-2 sm:mt-0">
          {job.job_employment_type || 'Type not available'}
        </span>
      </div>
      <div className="flex flex-wrap gap-4 text-sm text-gray-600">
        <span className="flex items-center gap-1"><span role="img" aria-label="location">📍</span> {job.job_country || 'Location not available'}</span>
        <span className="flex items-center gap-1"><span role="img" aria-label="calendar">📅</span> {formatDate(job.job_posted_at_datetime_utc)}</span>
      </div>
      <p className="text-gray-700 text-sm leading-relaxed">
        {truncateDescription(job.job_description)}
      </p>
      {job.job_apply_link && (
        <a
          href={job.job_apply_link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block w-full sm:w-auto text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow transition-colors duration-150 mt-2"
        >
          Apply Now
        </a>
      )}
    </div>
  );
};

export default JobCard; 