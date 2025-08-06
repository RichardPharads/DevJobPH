import axios from "axios";
import { useEffect, useState } from "react";

// TypeScript interfaces for better type safety
interface JobData {
  job_title?: string;
  employer_name?: string;
  job_country?: string;
  job_description?: string;
  job_employment_type?: string;
  job_apply_link?: string;
  job_posted_at_datetime_utc?: string;
}

interface ApiResponse {
  data: JobData[];
  status: string;
  request_id: string;
  parameters: {
    query: string;
    page: string;
    num_pages: string;
    country: string;
    date_posted: string;
  };
}

interface UseFetchDataReturn {
  data: JobData[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

const useFetchData = (searchTerm: string): UseFetchDataReturn => {
  const [data, setData] = useState<JobData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const options = {
        method: 'GET',
        url: 'https://jsearch.p.rapidapi.com/search',
        params: {
          query: searchTerm,
          page: '1',
          num_pages: '1',
          country: 'ph',
          date_posted: 'all'
        },
        headers: {
          'x-rapidapi-key': import.meta.env.VITE_RAPIDAPI_KEY,
          'x-rapidapi-host': 'jsearch.p.rapidapi.com'
        }
      };

      const response = await axios.request<ApiResponse>(options);
      setData(response.data.data || []);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred while fetching data';
      setError(errorMessage);
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return {
    data,
    loading,
    error,
    refetch: fetchData
  };
};

export default useFetchData; 