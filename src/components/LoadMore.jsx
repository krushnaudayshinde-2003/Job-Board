export default function LoadMore({ onClick, loading }) {
  return (
    <button onClick={onClick} disabled={loading}>
      {loading ? "Loading..." : "Load More"}
    </button>
  );
}