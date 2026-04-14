import { useEffect, useState } from "react";

const PAGE_SIZE = 6;

export default function useJobs() {
  const [jobIds, setJobIds] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);

  // Fetch job IDs once
  useEffect(() => {
    fetch("https://hacker-news.firebaseio.com/v0/jobstories.json")
      .then((res) => res.json())
      .then((data) => setJobIds(data));
  }, []);

  // Fetch jobs when page or jobIds change
  useEffect(() => {
    if (jobIds.length === 0) return;

    const fetchJobs = async () => {
      setLoading(true);

      const start = page * PAGE_SIZE;
      const end = start + PAGE_SIZE;

      const idsToFetch = jobIds.slice(start, end);

      const requests = idsToFetch.map((id) =>
        fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`)
          .then((res) => res.json())
      );

      const newJobs = await Promise.all(requests);

      setJobs((prev) => [...prev, ...newJobs]);
      setLoading(false);
    };

    fetchJobs();
  }, [jobIds, page]);

  const loadMore = () => {
    setPage((prev) => prev + 1);
  };

  const hasMore = jobs.length < jobIds.length;

  return { jobs, loadMore, hasMore, loading };
}