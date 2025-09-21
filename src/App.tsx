import { Header } from "@/sections/Header";
import { Main } from "./components/Main";
import { Footer } from "@/sections/Footer";

export const App = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Main />
      <Footer />
    </div>
  );
};
