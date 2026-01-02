// import React from 'react';
// import AppBar from '@mui/material/AppBar';
// import Toolbar from '@mui/material/Toolbar';
// import Typography from '@mui/material/Typography';
// import Button from '@mui/material/Button';
// import { useNavigate } from 'react-router-dom';

// export default function NavBar() {
//   const navigate = useNavigate();
//   const user = JSON.parse(localStorage.getItem('user') || '{}');

//   function logout() {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     navigate('/login');
//   }

//   return (
//     <AppBar position="static" color="primary">
//       <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
//         <div>
//           <Typography variant="h6" sx={{ cursor: 'pointer' }} onClick={() => navigate('/')}>
//             CARDIO-AI • ECG
//           </Typography>
//           <Button color="inherit" onClick={() => navigate('/')}>Home</Button>
//           <Button color="inherit" onClick={() => navigate('/check')}>Check ECG</Button>
//           <Button color="inherit" onClick={() => navigate('/ecg-history')}>ECG History</Button>
//           <Button color="inherit" onClick={() => navigate('/patients')}>Patient History</Button>
//         </div>

//         <div>
//           <Typography variant="body2" sx={{ display: 'inline-block', mr: 2 }}>
//             {user.name}
//           </Typography>
//           <Button color="inherit" onClick={logout}>Logout</Button>
//         </div>
//       </Toolbar>
//     </AppBar>
//   );
// }
// import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Activity, History, Users, LogOut } from "lucide-react";
import HeartIcon from "./HeartIcon";
import { cn } from "../lib/utils"; // ensure this exists

const NavBar = () => {
  const location = useLocation();
  const navItems = [
    { path: "/home", label: "Home", icon: Home },
    { path: "/check-ecg", label: "Check ECG", icon: Activity },
    { path: "/ecg-history", label: "ECG History", icon: History },
    { path: "/patient-history", label: "Patients", icon: Users }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/60 backdrop-blur-md border-b border-pink-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/home" className="flex items-center gap-3">
            <HeartIcon size={28} />
            <span className="text-xl font-bold text-pink-600">CARDIO-AI</span>
          </Link>

          {/* desktop */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition",
                    isActive(item.path)
                      ? "bg-pink-50 text-pink-600 shadow-sm"
                      : "text-gray-600 hover:text-pink-600 hover:bg-pink-50"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
            <Link to="/" className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-red-500">
              <LogOut className="h-4 w-4" /> Logout
            </Link>
          </div>

          {/* mobile */}
          <div className="md:hidden flex items-center gap-3">
            <Link to="/" className="text-gray-600 hover:text-pink-600">
              <LogOut className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
