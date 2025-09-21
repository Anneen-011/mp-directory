import MPList from "./components/MPList";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center px-6 py-12">
      {/* Hero Section */}
      <section className="text-center mb-12">
        <h1 className="text-5xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 drop-shadow-lg">
          ทำเนียบสมาชิกสภาผู้แทนราษฎร
        </h1>
        
      </section>

      {/* Form + List */}
      <MPList />
    </div>
  );
}
