export default function MovieCard({ movie }) {
  const posterUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  return (
    <div className="bg-slate-900 rounded-lg overflow-hidden shadow-lg transition-transform hover:scale-105 cursor-pointer">
      <img
        src={
          movie.poster_path
            ? posterUrl
            : "https://placehold.co/500x750?text=No+Image"
        }
        alt={movie.title}
        className="w-full h-auto"
      />
      <div className="p-4">
        <h3 className="text-white font-bold truncate">{movie.title}</h3>
        <p className="text-slate-400 text-sm">
          {movie.release_date?.split("-")[0]}
        </p>
      </div>
    </div>
  );
}
