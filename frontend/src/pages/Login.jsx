// import React, { useState } from 'react';
// import Container from '@mui/material/Container';
// import Paper from '@mui/material/Paper';
// import TextField from '@mui/material/TextField';
// import Typography from '@mui/material/Typography';
// import Button from '@mui/material/Button';
// import Box from '@mui/material/Box';
// import { api } from '../services/api';
// import { useNavigate } from 'react-router-dom';

// export default function Login() {
//   const [isRegister, setIsRegister] = useState(false);
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [err, setErr] = useState(null);
//   const navigate = useNavigate();

//   async function submit(e) {
//     e.preventDefault();
//     setErr(null);

//     try {
//       const body = isRegister ? { name, email, password } : { email, password };
//       const route = isRegister ? '/auth/register' : '/auth/login';

//       const res = await api.post(route, body, false);
//       localStorage.setItem('token', res.token);
//       localStorage.setItem('user', JSON.stringify(res.user));

//       navigate('/');
//       window.location.reload();
//     } catch (error) {
//       setErr(error.data?.message || error.message);
//     }
//   }

//   return (
//     <Container maxWidth="sm" sx={{ mt: 6 }}>
//       <Paper sx={{ p: 4 }}>
//         <Typography variant="h5" gutterBottom>
//           {isRegister ? 'Register' : 'Login'} — CARDIO-AI
//         </Typography>

//         {err && <Typography color="error">{err}</Typography>}

//         <Box component="form" sx={{ display: 'grid', gap: 2 }} onSubmit={submit}>
//           {isRegister && (
//             <TextField label="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
//           )}
//           <TextField label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
//           <TextField label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

//           <Button type="submit" variant="contained">
//             {isRegister ? 'Create Account' : 'Login'}
//           </Button>

//           <Button variant="text" onClick={() => setIsRegister(!isRegister)}>
//             {isRegister ? 'Already have an account? Login' : 'Create a new account'}
//           </Button>
//         </Box>
//       </Paper>
//     </Container>
//   );
// }
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import FlowingBackground from "../components/FlowingBackground";
import CanvasWave from "../utils/CanvasWave";
import HeartIcon from "../components/HeartIcon";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/home");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <FlowingBackground />

      {/* ECG Waves */}
      <div className="absolute top-1/4 left-0 right-0 opacity-10">
        <CanvasWave className="text-heart-red h-32" />
      </div>
      <div className="absolute bottom-1/4 left-0 right-0 opacity-10">
        <CanvasWave className="text-heart-pink h-24" />
      </div>

      <div className="w-full max-w-md relative z-10">
        
        {/* Logo Section */}
        <div className="text-center mb-8 animate-fade-in-up">
          <div className="inline-flex items-center justify-center mb-4">
            <HeartIcon size={48} />
          </div>
          <h1 className="text-4xl font-bold text-gradient-heart mb-2">CARDIO-AI</h1>
          <p className="text-muted-foreground">ECG Analysis Platform</p>
        </div>

        {/* Login Card */}
        <Card className="glass border-border/50 shadow-2xl shadow-heart-red/10 animate-fade-in-up animation-delay-200">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
            <CardDescription className="text-base">
              <span className="font-extrabold text-foreground">Easy to Use</span> — Sign in to continue
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="doctor@hospital.com"
                    className="pl-10 bg-background/50"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />

                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="pl-10 pr-10 bg-background/50"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />

                  {/* Toggle password visibility */}
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-end">
                <Link
                  to="/forgot-password"
                  className="text-sm text-primary hover:text-primary/80 transition-colors"
                >
                  Forgot password?
                </Link>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-heart-red via-heart-pink to-heart-coral hover:opacity-90 transition-opacity text-white font-semibold h-11 shadow-lg shadow-heart-red/25"
              >
                Sign In
              </Button>
            </form>

            {/* Create Account Link */}
            <div className="mt-6 text-center">
              <p className="text-muted-foreground text-sm">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="text-primary font-semibold hover:text-primary/80 transition-colors"
                >
                  Create Account
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        <p className="text-center mt-6 text-sm text-muted-foreground animate-fade-in-up animation-delay-300">
          Powered by AI • Trusted by Healthcare Professionals
        </p>
      </div>
    </div>
  );
};

export default Login;
