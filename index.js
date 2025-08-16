import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <header className="bg-pink-600 text-white p-6 text-center text-2xl font-bold">
        Lokolu
      </header>
      <main className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-semibold mb-6">Find what you need, nearby</h1>
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search listings..."
            className="w-full p-3 border border-gray-300 rounded-lg"
          />
        </div>
        <div className="grid grid-cols-3 gap-4 mb-8">
          <Link href="/real-estate">
            <div className="p-6 border rounded-lg shadow hover:shadow-md text-center bg-pink-100 cursor-pointer">
              🏠 Real Estate
            </div>
          </Link>
          <Link href="/jobs">
            <div className="p-6 border rounded-lg shadow hover:shadow-md text-center bg-pink-100 cursor-pointer">
              💼 Jobs
            </div>
          </Link>
          <Link href="/furniture">
            <div className="p-6 border rounded-lg shadow hover:shadow-md text-center bg-pink-100 cursor-pointer">
              🪑 Furniture
            </div>
          </Link>
        </div>
      </main>
      <footer className="text-center text-sm text-gray-400 py-6">
        &copy; {new Date().getFullYear()} Lokolu
      </footer>
    </div>
  );
}