// import React from 'react';
// import { Routes, Route, Navigate } from 'react-router-dom';
// import Login from './pages/Login';
// import Home from './pages/Home';
// import CheckECG from './pages/CheckECG';
// import ECGHistory from './pages/ECGHistory';
// import PatientHistory from './pages/PatientHistory';
// import NavBar from './components/NavBar';

// function App() {
//   const token = localStorage.getItem('token');

//   return (
//     <>
//       {token && <NavBar />}
//       <Routes>
//         <Route path="/login" element={<Login />} />
//         <Route path="/" element={token ? <Home /> : <Navigate to="/login" replace />} />
//         <Route path="/check" element={token ? <CheckECG /> : <Navigate to="/login" replace />} />
//         <Route path="/ecg-history" element={token ? <ECGHistory /> : <Navigate to="/login" replace />} />
//         <Route path="/patients" element={token ? <PatientHistory /> : <Navigate to="/login" replace />} />
//       </Routes>
//     </>
//   );
// }

// export default App;
import { Toaster as Sonner } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Home from "./pages/Home";
import CheckECG from "./pages/CheckECG";
import ECGHistory from "./pages/ECGHistory";
import PatientHistory from "./pages/PatientHistory";
import NotFound from "./pages/NotFound";
// import "./App.css";


const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Sonner />

        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/check-ecg" element={<CheckECG />} />
          <Route path="/ecg-history" element={<ECGHistory />} />
          <Route path="/patient-history" element={<PatientHistory />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
