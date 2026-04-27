import { useState } from "react";
import "./index.css";
import TopNav from "./components/TopNav";
import BottomNav from "./components/BottomNav";
import LoginUI from "./components/Login";
import Scanner from "./components/Scanner";

function App() {
  const [page, setPage] = useState("login")

  return (
    <div className="min-h-screen w-full bg-white flex justify-center">
      <div className="relative bg-gray-50 min-h-screen w-full mx-auto overflow-hidden shadow-lg">
        <TopNav />
        {page === 'login' &&<LoginUI setPage={setPage} />}
        {page === 'scan' && <Scanner />}
        <BottomNav page={page} setPage={setPage}/>
      </div>
    </div>
  );
}

export default App;
