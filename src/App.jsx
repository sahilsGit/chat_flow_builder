import { Outlet, Link } from "react-router-dom"; // Import Outlet
import { ThemeToggle } from "./components/ui/theme-toggle";

function App() {
  return (
    <div className="h-screen flex flex-col">
      <header>
        <nav className="flex w-full justify-between items-center py-4 px-12 border">
          <Link to="/" className="text-xl font-bold">
            Chatbot Flow Builder
          </Link>
          <div className="flex items-center">
            <ThemeToggle />
          </div>
        </nav>
      </header>
      <main className="flex-1 overflow-hidden">
        <Outlet />
      </main>
    </div>
  );
}

export default App;
