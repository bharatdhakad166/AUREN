import Navbar from "./components/Navbar";

const App = () =>{
  return (
    <div className="min-h-screen bg-[#f8f9fc]">

      <Navbar />

      <main
        id="home"
        className="max-w-7xl mx-auto px-6 py-20"
      >
        <h1 className="text-4xl font-bold text-[#172033]">
          Welcome to AUREN
        </h1>

        <p className="mt-4 text-gray-500 text-lg">
          Your personal learning journey starts here.
        </p>

      </main>

    </div>
  )
}

export default App;