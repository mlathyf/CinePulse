export default function NavBar() {
  return (
    <header className="bg-slate-900 p-2">
      <nav className="flex items-center">
        <span className="text-lg text-white">CinePulse</span>
        <input
          type="text"
          placeholder="Search for ..."
          className="bg-white mx-auto py-1 px-2 rounded-lg "
        />
      </nav>
    </header>
  );
}
