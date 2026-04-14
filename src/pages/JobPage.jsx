import useJobs from "../hooks/useJobs";
import JobList from "../components/JobList";
import LoadMore from "../components/LoadMore";

export default function JobsPage() {
  const { jobs, loadMore, hasMore, loading } = useJobs();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Hacker News Jobs</h1>

      <JobList jobs={jobs} />

      {hasMore && (
        <LoadMore onClick={loadMore} loading={loading} />
      )}
    </div>
  );
}