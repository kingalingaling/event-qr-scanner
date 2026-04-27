import { useState, useEffect } from "react";

const Scanner = () => {
  const [flashOn, setFlashOn] = useState<boolean>(false);
  const [scanStatus, setScanStatus] = useState<"searching" | "found" | "error">(
    "searching"
  );
  const [scanAnimation, setScanAnimation] = useState<boolean>(true);
  const [showToast, setShowToast] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string>("");
  const [toastType, setToastType] = useState<"success" | "error">("success");

  const [showManualEntry, setShowManualEntry] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  // Simulate scanning process
  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     if (scanStatus === "searching") {
  //       setScanStatus("found");
  //       showSuccessToast("Ticket verified successfully!");
  //     }
  //   }, 3000);
  //   return () => clearTimeout(timer);
  // }, [scanStatus]);
  const toggleFlash = () => {
    setFlashOn(!flashOn);
  };
  const showSuccessToast = (message: string) => {
    setToastMessage(message);
    setToastType("success");
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };
  const showErrorToast = (message: string) => {
    setToastMessage(message);
    setToastType("error");
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };
  const resetScan = () => {
    setScanStatus("searching");
  };
  return (
    <div className="relative bg-black h-full w-full max-w-[375px] mx-auto overflow-hidden">
      {/* Camera Viewfinder (simulated) */}
      <div className="absolute inset-0 bg-gray-900">
        <div className="w-full h-full relative">
          <img
            src="https://readdy.ai/api/search-image?query=dark%20blurry%20concert%20venue%20background%20with%20crowd%20silhouettes%2C%20dimly%20lit%20environment%2C%20realistic%20photography%20style%2C%20low%20light%20conditions%2C%20stage%20lighting%20in%20distance%2C%20atmospheric%2C%20moody%2C%20perfect%20for%20camera%20viewfinder%20background&width=375&height=762&seq=1&orientation=portrait"
            alt="Camera viewfinder"
            className="w-full h-full object-cover opacity-80"
          />
        </div>
      </div>
      {/* Nav Bar */}
      <div className="fixed top-0 w-full bg-white bg-opacity-90 shadow-md z-50 px-4 py-3 flex items-center justify-between">
        <div className="text-center">
          <h1 className="text-lg font-semibold text-gray-800">Scan Ticket</h1>
        </div>
        <button
          onClick={toggleFlash}
          className="text-gray-700 p-2 rounded-full cursor-pointer hover:bg-gray-100 transition-colors"
        >
          <i
            className={`fas ${
              flashOn
                ? "fa-bolt text-yellow-500"
                : "fa-bolt-lightning text-gray-600"
            } text-lg`}
          ></i>
        </button>
      </div>
      {/* Scanning Frame */}
      <div className="absolute inset-0 flex items-center justify-center z-10 px-6 pt-16 pb-32">
        <div className="relative">
          {/* Scanning frame */}
          <div className="w-64 h-64 border-2 border-blue-500 rounded-lg relative">
            {/* Scanning animation */}
            {scanAnimation && (
              <div
                className={`absolute left-0 right-0 h-0.5 bg-blue-500 opacity-80 transition-transform duration-2000 ease-in-out ${
                  scanStatus === "searching" ? "animate-scan" : ""
                }`}
                style={{
                  boxShadow: "0 0 8px 2px rgba(59, 130, 246, 0.5)",
                }}
              ></div>
            )}
            {/* Status indicators */}
            {scanStatus === "found" && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-green-500 bg-opacity-20 rounded-lg w-full h-full flex items-center justify-center">
                  <div className="bg-white rounded-full p-3">
                    <i className="fas fa-check text-green-500 text-2xl"></i>
                  </div>
                </div>
              </div>
            )}
            {scanStatus === "error" && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-red-500 bg-opacity-20 rounded-lg w-full h-full flex items-center justify-center">
                  <div className="bg-white rounded-full p-3">
                    <i className="fas fa-times text-red-500 text-2xl"></i>
                  </div>
                </div>
              </div>
            )}
          </div>
          {/* Instruction text */}
          <div className="absolute -top-12 left-0 right-0 text-center">
            <p className="text-white text-sm font-medium bg-black bg-opacity-50 py-2 px-4 rounded-full inline-block">
              Position QR code within frame
            </p>
          </div>
          {/* Reset button (appears after scan) */}
          {scanStatus !== "searching" && (
            <div className="absolute -bottom-16 left-0 right-0 text-center">
              <button
                onClick={resetScan}
                className="!rounded-button bg-blue-600 text-white py-2 px-6 rounded-full text-sm font-medium cursor-pointer hover:bg-blue-700 transition-colors"
              >
                Scan Again
              </button>
            </div>
          )}
        </div>
      </div>
      {/* Bottom Action Area */}
      <div className="fixed bottom-16 left-0 right-0 bg-black bg-opacity-70 py-4 px-6 z-20">
        <div className="flex justify-between">
          <button className="!rounded-button flex items-center justify-center cursor-pointer bg-transparent border border-white text-white py-2 px-4 rounded-lg text-sm hover:bg-white hover:bg-opacity-10 transition-colors">
            <i className="fas fa-keyboard mr-2"></i>
            <span>Manual Entry</span>
          </button>
          <button className="!rounded-button flex items-center justify-center cursor-pointer bg-transparent border border-white text-white py-2 px-4 rounded-lg text-sm hover:bg-white hover:bg-opacity-10 transition-colors">
            <i className="fas fa-history mr-2"></i>
            <span>View History</span>
          </button>
        </div>
      </div>

      {/* Manual Entry */}
      {showManualEntry && (
        <div className="fixed bottom-16 left-0 right-0 bg-white rounded-t-2xl bg-opacity-70 py-4 px-6 z-30">
          <div className="flex flex-col gap-x-5">
            <div className="!rounded-button flex items-center justify-center cursor-pointer bg-transparent border border-white py-2 px-4 rounded-lg text-sm hover:bg-white hover:bg-opacity-10 transition-colors">
              <i className="fi fi-tr-ticket-alt text-2xl mr-2 text-gray-500"></i>
              <input
                id="ticketId"
                type="text"
                // value={email}
                // onChange={(e) => setEmail(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                placeholder="Ticket ID"
                required
              />
            </div>
            <button className="flex items-center justify-center w-1/2 mx-auto cursor-pointer text-white font-semibold mt-2 bg-blue-600 border border-white  py-2 px-4 rounded-lg text-sm hover:opacity-70 transition-colors">
              <i className="fas fa-history mr-2"></i>
              <span>Verify</span>
            </button>
          </div>
        </div>
      )}
      {/* Recent Scans
      <div className="fixed bottom-16 left-0 right-0 bg-white rounded-t-2xl bg-opacity-70 py-4 px-6 z-30">
        <div className="flex w-full justify-between items-center">
          <h2 className="text-xl font-bold">Recent Scans</h2>
          <div className="flex gap-x-3 justify-end text-xs">
            <div className="flex bg-green-100 text-green-600 py-1 px-2 rounded-full">
              <span className="font-semibold mr-1">46 </span>
              <span>Valid</span>
            </div>
            <div className="flex bg-red-100 text-red-500 py-1 px-2 rounded-full">
              <span className="font-semibold mr-1">10 </span>
              <span>Invalid</span>
            </div>
          </div>
        </div>

        <div className="flex justify-between">
          <button className="!rounded-button flex items-center justify-center cursor-pointer bg-transparent border border-white py-2 px-4 rounded-lg text-sm hover:bg-white hover:bg-opacity-10 transition-colors">
            <i className="fas fa-keyboard mr-2"></i>
            <span>Manual Entry</span>
          </button>
          <button className="!rounded-button flex items-center justify-center cursor-pointer bg-transparent border border-white  py-2 px-4 rounded-lg text-sm hover:bg-white hover:bg-opacity-10 transition-colors">
            <i className="fas fa-history mr-2"></i>
            <span>View History</span>
          </button>
        </div>
      </div> */}

      {/* TIcket Details */}
      <div className="fixed bottom-16 left-0 right-0 bg-white rounded-t-2xl bg-opacity-70 py-4 px-6 z-30 max-h-1/2 overflow-hidden">
        <div className="flex w-full items-center justify-between">
          <h2 className="text-xl font-bold">Ticket Details</h2>
          {/* <div className="flex gap-x-2 items-center justify-end text-sm text-green-600">
            <i className="fi fi-sr-check-circle"></i>
            <span> Already Verified</span>
          </div> */}
          <div className="flex gap-x-2 items-center justify-end text-sm text-yellow-600">
            <i className="fi fi-sr-limit-hand"></i>
            <span> Not Yet Verified</span>
          </div>
        </div>

        <div className="flex flex-col gap-y-4 overflow-y-auto max-h-[calc(50vh-3rem)]">
          <div className="flex items-center justify-between h-auto font-bold text-base py-2">
            <span className="text-gray-600 w-1/2">Ticket ID</span>
            <p className="text-blue-950 w-1/2 my-auto h-full break-all">
              ManualEntrykdldkdlkjldjdljddkldjlkjlkllkllkjkljljjjlij
            </p>
          </div>
          <hr className="-my-2 opacity-20" />
          <div className="flex items-center justify-between h-auto font-bold text-base py-2">
            <span className="text-gray-600 w-1/2">Name</span>
            <p className="text-blue-950 w-1/2 my-auto h-full break-normal">
              Temilade Ayotunbosun
            </p>
          </div>
          <hr className="-my-2 opacity-20" />
          <div className="flex items-center justify-between h-auto font-bold text-base py-2">
            <span className="text-gray-600 w-1/2">Email</span>
            <p className="text-blue-950 w-1/2 my-auto h-full break-all">
              temiade@gmail.com
            </p>
          </div>
          <hr className="-my-2 opacity-20" />
          <div className="flex items-center justify-between h-auto font-bold text-base py-2">
            <span className="text-gray-600 w-1/2">Ticket Type</span>
            <p className="text-blue-950 w-1/2 break-normal my-auto h-full">
              VIP Tickets
            </p>
          </div>
          <hr className="-my-2 opacity-20" />
          <div className="flex items-center justify-between h-auto font-bold text-base py-2">
            <span className="text-gray-600 w-1/2 break-normal">Number of Tickets</span>
            <p className="text-blue-950 w-1/2 break-normal my-auto h-full">
              5
            </p>
          </div>
          <button className="bg-green-600 text-white px-4 py-2 w-2/3 mx-auto rounded-xl hover:opacity-70">
            Verify
          </button>
        </div>
      </div>
    </div>
  );
};
export default Scanner;
