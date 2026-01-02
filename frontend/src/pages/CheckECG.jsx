// import React, { useState } from 'react';
// import Container from '@mui/material/Container';
// import Paper from '@mui/material/Paper';
// import Typography from '@mui/material/Typography';
// import Button from '@mui/material/Button';
// import TextField from '@mui/material/TextField';
// import { api } from '../services/api';
// import CanvasWave from '../utils/CanvasWave';

// export default function CheckECG() {
//   const [samples, setSamples] = useState('');
//   const [preview, setPreview] = useState([]);
//   const [msg, setMsg] = useState('');

//   function parse(csv) {
//     return csv.split(',').map(n => parseFloat(n)).filter(n => !isNaN(n));
//   }

//   async function upload() {
//     const arr = parse(samples);
//     setPreview(arr);
//     try {
//       const res = await api.post('/ecg', {
//         durationSeconds: arr.length / 250,
//         samplingRate: 250,
//         samples: arr
//       });
//       setMsg(`Saved ECG record ID: ${res._id}`);
//     } catch (e) {
//       setMsg(`Error: ${e.message}`);
//     }
//   }

//   return (
//     <Container sx={{ mt: 4 }}>
//       <Paper sx={{ p: 3 }}>
//         <Typography variant="h6">Check ECG</Typography>
//         <TextField fullWidth multiline minRows={3} label="Enter comma-separated samples" value={samples} onChange={e => setSamples(e.target.value)} />
//         <Button sx={{ mt: 2 }} variant="contained" onClick={upload}>Upload</Button>
//         {msg && <Typography sx={{ mt: 2 }}>{msg}</Typography>}
//         {preview.length > 0 && (
//           <Paper sx={{ mt: 3, p: 2 }}>
//             <Typography variant="subtitle2">Waveform Preview</Typography>
//             <CanvasWave samples={preview} height={150} />
//           </Paper>
//         )}
//       </Paper>
//     </Container>
//   );
// }
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import NavBar from "../components/NavBar";
import FlowingBackground from "../components/FlowingBackground";
import CanvasWave from "../utils/CanvasWave";
import HeartIcon from "../components/HeartIcon";
import { Upload, FileImage, Zap } from "lucide-react";

const CheckECG = () => {
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  // Drag Events
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  // File Input
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <div className="min-h-screen relative">
      <FlowingBackground />
      <NavBar />

      <main className="container mx-auto px-4 pt-24 pb-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in-up">
          <div className="inline-flex items-center justify-center mb-4">
            <HeartIcon size={40} />
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Check <span className="text-gradient-heart">ECG</span>
          </h1>

          <p className="text-muted-foreground text-lg">
            <span className="font-extrabold text-foreground">Easy to Use</span> — Upload your ECG image for instant AI analysis
          </p>
        </div>

        {/* Upload Box */}
        <Card className="max-w-2xl mx-auto glass border-border/50 animate-fade-in-up animation-delay-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="text-heart-coral" />
              Upload ECG Image
            </CardTitle>
            <CardDescription>
              Supported formats: JPG, PNG, DICOM • Max size: 10MB
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Drag & Drop */}
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              className={`
                relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300
                ${dragActive ? "border-heart-red bg-heart-red/5" : "border-border hover:border-heart-pink hover:bg-secondary/50"}
                ${file ? "border-green-500 bg-green-50/50 dark:bg-green-900/10" : ""}
              `}
            >
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />

              {file ? (
                <div className="space-y-3">
                  <FileImage className="mx-auto h-12 w-12 text-green-500" />
                  <p className="font-medium text-foreground">{file.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                  <div>
                    <p className="font-medium text-foreground">Drag & drop your ECG image here</p>
                    <p className="text-sm text-muted-foreground mt-1">or click to browse files</p>
                  </div>
                </div>
              )}
            </div>

            {/* ECG Decoration Wave */}
            <div className="opacity-30">
              <CanvasWave samples={[]} height={48} />
            </div>

            {/* Patient Info */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="patientId">Patient ID (Optional)</Label>
                <Input id="patientId" placeholder="Enter patient ID" className="bg-background/50" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Notes (Optional)</Label>
                <Input id="notes" placeholder="Any additional notes" className="bg-background/50" />
              </div>
            </div>

            {/* Analyze Button */}
            <Button
              className="w-full h-12 text-lg bg-gradient-to-r from-heart-red via-heart-pink to-heart-coral hover:opacity-90 text-white font-semibold shadow-lg shadow-heart-red/25"
              disabled={!file}
            >
              <Zap className="mr-2" />
              Analyze ECG
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default CheckECG;

