type Props = {
  loading: boolean;
  error?: string;
  onPlay: () => void;
};

export default function HomeScreen({loading, error, onPlay}: Props) {
  const displayDate = new Date().toLocaleDateString('en-US', {
    dateStyle: 'full',
    timeZone: 'America/New_York',
  });

  return (
    <section className="screen home">
      <h1>BirdWalk</h1>

      <p className="slogan">"Let's go on a birdwalk!"</p>

      <p className="lede">
        Each day, visit one location with five bird sightings. Identify each
        one, learn, and share with friends.
      </p>

      <p className="todaysDate">{displayDate}</p>

      <button
        type="button"
        className="primary"
        onClick={onPlay}
        disabled={loading}
      >
        {loading ? 'Heading to the trailhead…' : 'Play'}
      </button>

      <ul className="home-notes">
        <li>Data sources: eBird API & Wikimedia Commons</li>
        <li>
          See something wrong?{' '}
          <a href="mailto:jake@jakeworth.com?subject=Birdwalk%20feedback">
            Send me an email
          </a>
        </li>
      </ul>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}
