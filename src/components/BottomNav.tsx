interface BottomNavProps {
  page: string;
  setPage: (v: string) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ page, setPage }) => {
  const updateNav = (newPage: string) => {
    setPage(newPage);
  };

  return (
    <div className="fixed bottom-0 w-full bg-white border-t border-gray-200 grid grid-cols-4 h-16 z-50">
      <button
        className={`flex flex-col items-center justify-center cursor-pointer ${
          page == "home" && "bg-gray-50"
        }`}
        onClick={() => updateNav("home")}
      >
        <i
          className={`fi fi-rs-home ${
            page == "home" ? "text-blue-600" : "text-gray-400"
          } text-xl mb-1`}
        ></i>
        <span className="text-xs text-gray-600">Home</span>
      </button>
      <button
        className={`flex flex-col items-center justify-center cursor-pointer ${
          page == "scan" && "bg-gray-50"
        }`}
        onClick={() => updateNav("scan")}
      >
        <i
          className={`fi fi-rs-qr-scan ${
            page == "scan" ? "text-blue-600" : "text-gray-400"
          } text-xl mb-1`}
        ></i>
        <span className="text-xs text-gray-600">Scan</span>
      </button>
      <button
        className={`flex flex-col items-center justify-center cursor-pointer ${
          page == "analytics" && "bg-gray-50"
        }`}
        onClick={() => updateNav("analytics")}
      >
        <i
          className={`fi fi-rr-chart-histogram ${
            page == "analytics" ? "text-blue-600" : "text-gray-400"
          } text-xl mb-1`}
        ></i>
        <span className="text-xs text-gray-600">Analytics</span>
      </button>
      <button
        className={`flex flex-col items-center justify-center cursor-pointer ${
          page == "profile" && "bg-gray-50"
        }`}
        onClick={() => updateNav("profile")}
      >
        <i
          className={`fi fi-rr-circle-user ${
            page == "home" ? "text-blue-600" : "text-gray-400"
          } text-xl mb-1`}
        ></i>
        <span className="text-xs text-gray-600">Profile</span>
      </button>
    </div>
  );
};

export default BottomNav;
