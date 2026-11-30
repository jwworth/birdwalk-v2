type Props = {
  loading: boolean;
  error?: string;
  onPlay: () => void;
};

export default function HomeScreen({loading, error, onPlay}: Props) {
  return (
    <section className="screen home">
      <h1>BirdWalk</h1>

      <p className="lede">
        Each day, visit one location and identify five birds. Identify each one,
        learn, and share with friends.
      </p>

      <button
        type="button"
        className="primary"
        onClick={onPlay}
        disabled={loading}
      >
        {loading ? 'Heading to the trailhead…' : 'Play'}
      </button>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}
