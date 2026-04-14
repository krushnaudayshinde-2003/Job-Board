import formatDate from "../utils/FormatDate";

export default function JobItem({ job }) {
  return (
    <li style={{ marginBottom: "15px" }}>
      <div>
        {job.url ? (
          <a href={job.url} target="_blank" rel="noreferrer">
            {job.title}
          </a>
        ) : (
          <span>{job.title}</span>
        )}
      </div>

      <div style={{ fontSize: "14px", color: "gray" }}>
        By {job.by} | {formatDate(job.time)}
      </div>
    </li>
  );
}