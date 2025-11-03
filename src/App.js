import React, { useState, useEffect, useRef } from 'react';

// NOTE: This application relies on the global 'Quagga' object which is loaded 
// dynamically via a CDN script tag in the useEffect hook.

// === 1. SVG Icons for the background (drug-related) ===
const DrugIcon1 = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-indigo-300 opacity-20">
        <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z" clipRule="evenodd" />
    </svg>
); 
const DrugIcon2 = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-indigo-300 opacity-20">
        <path fillRule="evenodd" d="M11.47 2.47a.75.75 0 0 1 1.06 0l3.75 3.75a.75.75 0 0 1 0 1.06L13.25 12l2.25 2.25a.75.75 0 0 1 0 1.06l-3.75 3.75a.75.75 0 0 1-1.06 0l-3.75-3.75a.75.75 0 0 1 0-1.06L10.75 12 8.22 9.47a.75.75 0 0 1 0-1.06l3.75-3.75ZM12 4.062 10.47 5.592 11.97 7.092 13.5 5.562 12 4.062ZM8.47 8.592 6.97 7.092 5.5 8.562 7 10.062 8.47 8.592ZM15.5 8.562 14 10.062 15.5 11.562 17 10.062 15.5 8.562ZM12 19.938 13.5 18.438 11.97 16.908 10.47 18.408 12 19.938ZM8.47 15.408 6.97 16.908 5.5 15.438 7 13.938 8.47 15.408ZM15.5 15.438 14 13.938 15.5 12.438 17 13.938 15.5 15.438Z" clipRule="evenodd" />
    </svg>
); 
const DrugIcon3 = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-indigo-300 opacity-20">
        <path d="M12 7.5a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5ZM1.5 1.5l1.5 1.5v4.875a3 3 0 0 0 3 3h1.375c.108 0 .21.05.275.13l1.125 1.5c.135.18.39.18.525 0l1.125-1.5a.375.375 0 0 1 .275-.13h1.375a3 3 0 0 0 3-3V3L22.5 1.5M16.5 12.75h2.25V18l2.25 2.25V21H1.5v-.75L3.75 18v-5.25H6a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3ZM10.875 12l-1.5 2-1.5-2h3Z" />
    </svg>
); 
const DrugIcon4 = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-indigo-300 opacity-20">
        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM9.141 8.79a.75.75 0 0 0-1.06 1.06L10.94 12l-2.86 2.15a.75.75 0 0 0 1.06 1.06l3.25-2.437a.75.75 0 0 0 0-1.126L9.14 8.79Z" clipRule="evenodd" />
    </svg>
); 
const icons = [DrugIcon1, DrugIcon2, DrugIcon3, DrugIcon4];

// === 2. Main Tracking Application Placeholder Component ===
const MainTrackingApp = ({ initialScannedLotId, onLogout }) => (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-8">
        <div className="bg-white p-10 rounded-xl shadow-2xl text-center max-w-lg w-full">
            <h2 className="text-4xl font-bold text-indigo-700 mb-4">Main Tracking Portal</h2>
            {initialScannedLotId ? (
                <div className="mt-6 p-4 bg-green-50 border-l-4 border-green-500 text-green-800 rounded-lg">
                    <p className="text-lg font-semibold">Scan Successful!</p>
                    <p className="mt-2 text-md">
                        Tracking **Lot ID**: <span className="font-mono bg-green-200 p-1 rounded-md text-gray-800">{initialScannedLotId}</span>.
                    </p>
                    <p className="text-sm mt-1 text-gray-600">This ID was extracted using real-time barcode detection from the camera stream.</p>
                </div>
            ) : (
                <p className="mt-4 text-lg text-gray-700">Organization Login Successful. Ready to manage inventory.</p>
            )}
            <button 
                onClick={onLogout} 
                className="mt-8 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:bg-indigo-700 transition duration-300 transform hover:scale-105"
            >
                Back to Welcome Screen
            </button>
        </div>
    </div>
);

// === 3. Main Application Component ===
const App = () => {
    const [currentPage, setCurrentPage] = useState('welcome');
    const [scannedLotId, setScannedLotId] = useState(null);
    const [cameraError, setCameraError] = useState(null);
    const [manualBarcode, setManualBarcode] = useState('');
    const [isScanning, setIsScanning] = useState(false);
    const [facingMode, setFacingMode] = useState(null); // 'user' or 'environment'
    
    const scannerRef = useRef(null);
    const quaggaLoaded = useRef(false);

    // Dynamic Script Loading for QuaggaJS
    useEffect(() => {
        // Load QuaggaJS only once
        if (currentPage === 'cameraScan' && typeof window.Quagga === 'undefined' && !quaggaLoaded.current) {
            const script = document.createElement('script');
            script.src = "https://cdn.jsdelivr.net/npm/quagga@0.12.1/dist/quagga.min.js";
            script.async = true;
            document.head.appendChild(script);
            quaggaLoaded.current = true;

            script.onload = () => {
                console.log("QuaggaJS loaded.");
                startScanner();
            };
            
            return () => {
                // Cleanup on unmount
                if (script.parentNode) {
                    script.parentNode.removeChild(script);
                }
            };
        }
        
        // Start scanner if already loaded and on scan page
        if (currentPage === 'cameraScan' && typeof window.Quagga !== 'undefined') {
             startScanner();
        } else {
            stopScanner();
        }
        
        return () => {
            stopScanner();
        };
    }, [currentPage, facingMode]); // Dependency on facingMode ensures scanner restarts if camera is switched
    
    // --- Barcode Scanning Logic using QuaggaJS ---

    const startScanner = () => {
        if (typeof window.Quagga === 'undefined' || !scannerRef.current || !facingMode) return;

        setIsScanning(true);
        setCameraError(null);

        window.Quagga.init({
            inputStream: {
                name: "Live",
                type: "LiveStream",
                target: scannerRef.current, // Pass the DOM element to Quagga
                constraints: {
                    facingMode: facingMode // Use selected camera mode
                },
                area: { // Restrict scanning to a specific area (improves performance/accuracy)
                    top: "20%",
                    right: "20%",
                    left: "20%",
                    bottom: "20%"
                }
            },
            decoder: {
                readers: ["code_128_reader", "ean_reader", "upc_reader", "code_39_reader"]
            }
        }, function (err) {
            if (err) {
                console.error(err);
                setCameraError(`Scanner failed to start using the ${facingMode} camera. Please check camera permissions.`);
                setIsScanning(false);
                return;
            }
            console.log("Quagga initialization finished. Starting detection.");
            window.Quagga.start();
        });

        window.Quagga.onDetected(handleDetected);
    };

    const stopScanner = () => {
        if (typeof window.Quagga !== 'undefined' && isScanning) {
            window.Quagga.stop();
            window.Quagga.offDetected(handleDetected);
            setIsScanning(false);
            console.log("Quagga stopped.");
        }
    };

    const handleDetected = (result) => {
        if (result.codeResult.code && result.codeResult.fidelity > 0.8) { 
            stopScanner();
            handleScan(result.codeResult.code);
        }
    };

    // --- App Navigation Functions ---
    
    const handleManualScan = () => {
        if (manualBarcode.trim()) {
            stopScanner(); 
            handleScan(`MANUAL-${manualBarcode.trim()}`);
        }
    };

    const handleScan = (lotId) => {
        console.log("Scan initiated with Lot ID:", lotId);
        setScannedLotId(lotId);
        setCurrentPage('mainApp');
    };

    const handleStartScan = (mode) => {
        setFacingMode(mode);
        setManualBarcode(''); 
        setCameraError(null);
        setCurrentPage('cameraScan');
    };
    
    const handleLogin = () => {
        setScannedLotId(null);
        setCurrentPage('mainApp');
    };
    
    const handleLogout = () => {
        stopScanner(); 
        setCurrentPage('welcome');
        setScannedLotId(null);
        setManualBarcode('');
        setFacingMode(null);
    };
    
    const handleBackToCameraSelect = () => {
        stopScanner();
        setCameraError(null);
        setCurrentPage('cameraSelect');
    };

    // Utility function to render background icons (unchanged)
    const renderBackgroundIcons = () => {
        const iconElements = [];
        for (let i = 0; i < 50; i++) {
            const IconComponent = icons[Math.floor(Math.random() * icons.length)];
            iconElements.push(
                <div
                    key={i}
                    className="absolute z-0"
                    style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        transform: `rotate(${Math.random() * 360}deg)`,
                        animation: `fade-in ${2 + Math.random() * 5}s ease-out forwards`,
                        animationDelay: `${Math.random() * 2}s`
                    }}
                >
                    <IconComponent />
                </div>
            );
        }
        return iconElements;
    };


    if (currentPage === 'mainApp') {
        return <MainTrackingApp initialScannedLotId={scannedLotId} onLogout={handleLogout} />;
    }

    if (currentPage === 'cameraSelect') {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white p-4">
                <div className="max-w-md w-full p-8 bg-gray-800 rounded-2xl shadow-2xl text-center">
                    <h2 className="text-3xl font-bold mb-8 text-indigo-400">Choose Your Camera</h2>
                    <p className="text-gray-400 mb-6 text-sm">Select the best camera for scanning your product's barcode.</p>
                    
                    <div className="space-y-4">
                        <button
                            onClick={() => handleStartScan('environment')}
                            className="w-full flex items-center justify-center px-6 py-4 bg-green-600 text-white font-semibold rounded-xl shadow-lg hover:bg-green-700 transition duration-300 transform hover:scale-[1.02]"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6 mr-3">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-4.5H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                            </svg>
                            Back Camera (Best for Barcodes)
                        </button>

                        <button
                            onClick={() => handleStartScan('user')}
                            className="w-full flex items-center justify-center px-6 py-4 bg-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:bg-indigo-700 transition duration-300 transform hover:scale-[1.02]"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6 mr-3">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                            </svg>
                            Front Camera (Mirrored View)
                        </button>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="mt-6 w-full px-6 py-3 font-semibold rounded-xl shadow-lg bg-gray-600 text-white hover:bg-gray-700 transition duration-300"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        );
    }
    
    if (currentPage === 'cameraScan') {
        const isFrontCamera = facingMode === 'user';
        
        return (
            <div className="min-h-screen flex flex-col items-center justify-start pt-10 bg-gray-900 text-white p-4">
                <h2 className="text-2xl font-bold mb-6 text-indigo-400">
                    Scanning with {isFrontCamera ? 'Front Camera' : 'Back Camera'}
                </h2>
                
                {/* Scanner Viewport (QuaggaJS renders video stream here) */}
                <div 
                    ref={scannerRef} 
                    className="relative w-full max-w-lg aspect-video bg-gray-800 rounded-xl overflow-hidden shadow-2xl"
                    id="scanner-container"
                >
                    {/* Fallback/Error/Loading Message */}
                    {(!isScanning && !cameraError) && (
                         <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 p-4 text-center">
                            <p className="mt-4 text-white font-semibold flex items-center">
                                <svg className="animate-spin h-5 w-5 mr-3 text-indigo-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Initializing Camera...
                            </p>
                            <p className='text-sm mt-3'>Please grant camera permission.</p>
                         </div>
                    )}
                    {/* Error Message */}
                    {cameraError && (
                        <div className="absolute inset-0 flex items-center justify-center text-red-400 p-4 text-center bg-gray-900/90">
                            **{cameraError}**
                        </div>
                    )}
                    
                    {/* Barcode Guide Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-3/4 h-1/4 border-2 border-green-400 rounded-lg opacity-80 flex flex-col items-center justify-center backdrop-blur-sm bg-black/10 transition-colors duration-500">
                            <p className="text-sm font-bold text-white/90">ALIGN BARCODE HERE</p>
                            {isFrontCamera && (
                                <p className="text-xs text-yellow-300 font-semibold mt-1">
                                    Hold the barcode facing the camera (looks mirrored to you).
                                </p>
                            )}
                        </div>
                    </div>
                </div>
                
                <div className="mt-8 w-full max-w-sm space-y-4">
                    
                    <div className="text-gray-400 text-center text-sm font-semibold pt-2">
                        SCAN FAILED? ENTER MANUALLY
                    </div>

                    {/* Manual Input Field */}
                    <input
                        type="text"
                        placeholder="Enter 12-digit Lot/Barcode ID"
                        value={manualBarcode}
                        onChange={(e) => setManualBarcode(e.target.value.toUpperCase())}
                        className="w-full px-4 py-3 bg-gray-700 text-white placeholder-gray-400 border border-gray-600 rounded-xl focus:outline-none focus:border-indigo-500 text-lg shadow-inner transition duration-150"
                        maxLength={15}
                        disabled={isScanning}
                    />

                    {/* Submit Manual ID Button */}
                    <button
                        onClick={handleManualScan}
                        disabled={manualBarcode.trim().length < 5 || isScanning}
                        className={`w-full px-6 py-3 border border-transparent text-lg font-semibold rounded-xl shadow-lg 
                                    text-white transition-all duration-300 ease-in-out transform hover:scale-105
                                    ${manualBarcode.trim().length < 5 || isScanning ? 'bg-indigo-700 opacity-50 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-500 focus:ring-indigo-500'}`}
                    >
                        Submit Manual ID
                    </button>
                    
                    {/* Camera Select Button */}
                    <button
                        onClick={handleBackToCameraSelect} 
                        disabled={isScanning}
                        className={`w-full px-6 py-3 font-semibold rounded-xl shadow-lg transition duration-300 transform hover:scale-105
                            ${isScanning ? 'bg-gray-700 opacity-50 cursor-not-allowed' : 'bg-gray-700 text-white hover:bg-gray-600'}`}
                    >
                        Switch Camera / Go Back
                    </button>
                </div>
                
                {/* Custom CSS for Quagga elements (Conditional Flip for Front Camera) */}
                <style>{`
                    #scanner-container video {
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
                        /* Apply visual flip only for the front camera for user comfort */
                        ${isFrontCamera ? 'transform: scaleX(-1);' : ''}
                    }
                    #scanner-container canvas.drawingBuffer {
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
                    }
                `}</style>
            </div>
        );
    }

    // Welcome Screen View (default view)
    return (
        <div className="relative min-h-screen flex items-center justify-center bg-gray-50 overflow-hidden p-4">
            {/* Background Icons */}
            <div className="absolute inset-0 w-full h-full pointer-events-none opacity-5">
                {renderBackgroundIcons()}
            </div>

            {/* Main Content */}
            <div className="relative z-10 bg-white p-8 md:p-12 rounded-2xl shadow-2xl text-center max-w-sm w-full transform transition-all duration-300 ease-in-out">
                {/* Company Name */}
                <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-700 mb-6 tracking-tight">
                    PharmaLedger
                </h1>
                <p className="text-md text-gray-600 mb-8">Securely track your medicine's journey.</p>

                {/* Buttons */}
                <div className="space-y-4">
                    <button
                        onClick={() => setCurrentPage('cameraSelect')}
                        className={`w-full flex items-center justify-center px-6 py-4 border border-transparent text-lg font-semibold rounded-xl shadow-lg 
                                    text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 
                                    transition-all duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105`}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-6 h-6 mr-3">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175m0 0a2.291 2.291 0 00-.979 0m-1.342 3.345a2.291 2.291 0 000 3.623m-1.342-3.623c.065.2.141.398.237.592m4.507-4.88c.188-.363.27-.806.27-1.255A2.25 2.25 0 009.13 3.75H9.128c-.375 0-.747.08-.98.236l-.371.267M15.584 8.653a2.291 2.291 0 00-.979 0m-1.342 3.345a2.291 2.291 0 000 3.623m-1.342-3.623c.065.2.141.398.237.592m4.323-5.027c.22-.52.487-.997.807-1.409 2.185-2.91 5.917-3.08 8.162-.64A2.28 2.28 0 0121.75 9v.75m-4.5 0h-1.5m-1.5 0h-1.5m1.5 0v1.5m1.5-1.5v1.5m-1.5 0h-1.5m1.5 0h-1.5M9 16.5V18l-1.5.75V21H15v-.75L13.5 18V16.5M7.5 14.25h9" />
                        </svg>
                        Scan Drug Barcode
                    </button>
                    <button
                        onClick={handleLogin}
                        className="w-full flex items-center justify-center px-6 py-4 border border-transparent text-lg font-semibold rounded-xl shadow-lg 
                                    text-gray-700 bg-gray-200 hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 
                                    transition-all duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-6 h-6 mr-3">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                        </svg>
                        Login as Organization
                    </button>
                </div>
            </div>

            {/* Keyframe for fading in icons */}
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: scale(0.5) rotate(0deg); }
                    to { opacity: 0.1; transform: scale(1) rotate(var(--rotate-deg, 0deg)); }
                }
            `}</style>
        </div>
    );
};

export default App;
