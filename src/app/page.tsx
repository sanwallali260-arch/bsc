// app/page.tsx

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-8">
      <h1 className="text-4xl font-bold text-indigo-700 mb-6">
        My Photo Gallery
      </h1>
      <p className="text-gray-600 mb-8 text-center max-w-xl">
        A simple homepage with three pictures displayed in a clean grid layout.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl w-full">
        <img
          src="lali1"
          alt="Gallery One"
          className="rounded-xl shadow-lg w-full"
        />
        <img
          src="lali2"
          alt="Gallery Two"
          className="rounded-xl shadow-lg w-full"
        />
        <img
          src="lali3"
          alt="Gallery Three"
          className="rounded-xl shadow-lg w-full"
        />
      </div>
    </main>
  );
}
