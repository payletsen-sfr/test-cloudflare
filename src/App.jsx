import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-gray-900">
      <h1 className="text-4xl font-bold mb-6">⚡ Vite + React + Tailwind + JS</h1>
      
      <button
        onClick={() => setCount((c) => c + 1)}
        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Count is {count}
      </button>

      <p className="mt-4 text-gray-600">
        It's a footer
      </p>
    </div>
  )
}
