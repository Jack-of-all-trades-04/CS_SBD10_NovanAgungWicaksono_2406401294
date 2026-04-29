import { useState, useEffect } from 'react';
import Navbar from './components/navbar';
import Card from './components/card';

function App() {
  // Data sesuai soal
  const response = {
    results: [
      { id: 1, title: "sunt aut facere repellat", body: "quia et suscipit...", image: "https://picsum.photos/500?random=1" },
      { id: 2, title: "qui est esse", body: "est rerum tempore...", image: "https://picsum.photos/500?random=2" },
      { id: 3, title: "ea molestias quasi", body: "et iusto sed quo...", image: "https://picsum.photos/500?random=3" },
      { id: 4, title: "eum et est occaecati", body: "ullam et saepe...", image: "https://picsum.photos/500?random=4" },
      { id: 5, title: "nesciunt quas odio", body: "repudiandae veniam...", image: "https://picsum.photos/500?random=5" },
    ]
  };

  const [count, setCount] = useState(0);

  // Side Effect: Munculkan alert setiap kelipatan 10
  useEffect(() => {
    if (count !== 0 && count % 10 === 0) {
      alert(`Angka ${count} habis dibagi 10!`);
    }
  }, [count]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />

      <main className="max-w-6xl mx-auto p-8">
        {/* Section Counter */}
        <section className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 mb-12 text-center max-w-md mx-auto">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Counter Demo</h2>
          <div className="text-5xl font-black text-blue-600 mb-8">{count}</div>
          <div className="flex justify-center items-center gap-4">
            <button 
              onClick={() => setCount(count - 1)}
              className="w-12 h-12 flex items-center justify-center bg-gray-200 hover:bg-gray-300 rounded-full text-xl font-bold transition"
            >-</button>
            <button 
              onClick={() => setCount(0)}
              className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition"
            >Reset</button>
            <button 
              onClick={() => setCount(count + 1)}
              className="w-12 h-12 flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white rounded-full text-xl font-bold transition"
            >+</button>
          </div>
        </section>

        {/* Section Grid Cards */}
        <h2 className="text-2xl font-bold text-gray-800 mb-6">List Results</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {response.results.map((item) => (
            <Card 
              key={item.id} 
              title={item.title} 
              body={item.body} 
              image={item.image} 
            />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;