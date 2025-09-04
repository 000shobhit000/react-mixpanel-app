import { useEffect } from 'react';
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Profile from "./pages/Profile";
import mixpanel from "mixpanel-browser";

function App() {
  const location = useLocation();

  useEffect(() => {
    const startTime = Date.now(); // Record start time when component mounts

    const getAppVersion = () => {
      // Attempt to get the app version from an environment variable,
      // which is a common practice in React apps (e.g., set during build from package.json).
      return process.env.REACT_APP_VERSION || "N/A";
    };

    const getDeviceOS = () => {
      const userAgent = navigator.userAgent;
      if (userAgent.includes("Win")) return "Windows";
      if (userAgent.includes("Mac")) return "macOS";
      if (userAgent.includes("Android")) return "Android";
      // Check for iOS devices (iPhone, iPad, iPod)
      if (/(iPhone|iPad|iPod)/.test(userAgent)) return "iOS";
      if (userAgent.includes("Linux")) return "Linux";
      if (userAgent.includes("CrOS")) return "Chrome OS";
      return "Unknown";
    };

    // Ensure mixpanel is loaded and the track function is available before calling
    if (typeof mixpanel !== 'undefined' && typeof mixpanel.track === 'function') {
      mixpanel.track("App Started", {
        app_version: getAppVersion(),
        device_os: getDeviceOS(),
      });
    }

    // Return a cleanup function that will run when the component unmounts
    return () => {
      const endTime = Date.now();
      const sessionDurationSeconds = Math.round((endTime - startTime) / 1000); // Duration in seconds

      if (typeof mixpanel !== 'undefined' && typeof mixpanel.track === 'function') {
        mixpanel.track("App Closed", {
          session_duration: sessionDurationSeconds,
          app_version: getAppVersion(), // Optionally add for context
          device_os: getDeviceOS(),     // Optionally add for context
        });
      }
    };
  }, []); // Empty dependency array ensures this effect runs only once on component mount and cleanup runs on unmount

  // Effect to track screen views when the route changes
  useEffect(() => {
    const getScreenName = (pathname) => {
      switch (pathname) {
        case "/":
          return "Home";
        case "/products":
          return "Products";
        case "/cart":
          return "Cart";
        case "/checkout":
          return "Checkout";
        case "/profile":
          return "Profile";
        default:
          // Fallback for unknown paths or dynamic routes
          // Capitalize first letter and replace hyphens/underscores with spaces
          const name = pathname.substring(1).replace(/[-_]/g, ' ');
          return name ? name.charAt(0).toUpperCase() + name.slice(1) : "Unknown";
      }
    };

    const screenName = getScreenName(location.pathname);

    if (typeof mixpanel !== 'undefined' && typeof mixpanel.track === 'function') {
      mixpanel.track("Screen Viewed", {
        screen_name: screenName,
        current_path: location.pathname, // Optionally include the raw path for more context
      });
    }
  }, [location.pathname]); // Re-run this effect whenever the path changes

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;