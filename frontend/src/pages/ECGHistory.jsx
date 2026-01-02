// import React, { useEffect, useState } from 'react';
// import Container from '@mui/material/Container';
// import Paper from '@mui/material/Paper';
// import Typography from '@mui/material/Typography';
// import Button from '@mui/material/Button';
// import List from '@mui/material/List';
// import ListItem from '@mui/material/ListItem';
// import ListItemText from '@mui/material/ListItemText';
// import CanvasWave from '../utils/CanvasWave';
// import { api } from '../services/api';

// export default function ECGHistory() {
//   const [records, setRecords] = useState([]);
//   const [selected, setSelected] = useState(null);

//   useEffect(() => {
//     (async () => {
//       const res = await api.get('/ecg');
//       setRecords(res);
//     })();
//   }, []);

//   return (
//     <Container sx={{ mt: 4 }}>
//       <Paper sx={{ p: 3 }}>
//         <Typography variant="h6">ECG History</Typography>
//         <List>
//           {records.map(r => (
//             <ListItem key={r._id} secondaryAction={
//               <Button onClick={() => setSelected(r)}>View</Button>
//             }>
//               <ListItemText primary={`Record ${r._id.substring(0, 6)}`} secondary={`Samples: ${r.samples.length}`} />
//             </ListItem>
//           ))}
//         </List>

//         {selected && (
//           <Paper sx={{ mt: 3, p: 2 }}>
//             <Typography variant="subtitle1">ECG Record Preview</Typography>
//             <CanvasWave samples={selected.samples} height={200} />
//           </Paper>
//         )}
//       </Paper>
//     </Container>
//   );
// }
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import NavBar from "../components/NavBar";
import FlowingBackground from "../components/FlowingBackground";
import HeartIcon from "../components/HeartIcon";
import { History, Search, Eye, Download, Calendar } from "lucide-react";

const ECGHistory = () => {
  const ecgRecords = [
    { id: "ECG-001", patient: "John Doe", date: "2024-01-15", result: "Normal Sinus Rhythm", confidence: 98 },
    { id: "ECG-002", patient: "Jane Smith", date: "2024-01-14", result: "Atrial Fibrillation", confidence: 95 },
    { id: "ECG-003", patient: "Mike Johnson", date: "2024-01-14", result: "Normal Sinus Rhythm", confidence: 97 },
    { id: "ECG-004", patient: "Sarah Williams", date: "2024-01-13", result: "Sinus Bradycardia", confidence: 92 },
    { id: "ECG-005", patient: "David Brown", date: "2024-01-12", result: "Normal Sinus Rhythm", confidence: 99 },
  ];

  return (
    <div className="min-h-screen relative">
      <FlowingBackground />
      <NavBar />

      <main className="container mx-auto px-4 pt-24 pb-12 relative z-10">
        
        {/* Header */}
        <div className="mb-8 animate-fade-in-up">
          <div className="flex items-center gap-3 mb-2">
            <HeartIcon size={32} />
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              ECG <span className="text-gradient-heart">History</span>
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            <span className="font-extrabold text-foreground">Easy to Use</span> — View and manage all ECG analysis records
          </p>
        </div>

        {/* Search Section */}
        <Card className="glass border-border/50 mb-6 animate-fade-in-up animation-delay-100">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search by patient name or ECG ID..."
                  className="pl-10 bg-background/50"
                />
              </div>

              <Button variant="outline" className="border-heart-pink/50 text-heart-pink hover:bg-heart-pink/10">
                <Calendar className="mr-2 h-4 w-4" />
                Filter by Date
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* History List */}
        <Card className="glass border-border/50 animate-fade-in-up animation-delay-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <History className="text-heart-coral" />
              Analysis Records
            </CardTitle>
            <CardDescription>Total: {ecgRecords.length} records</CardDescription>
          </CardHeader>

          <CardContent>
            <div className="space-y-3">
              {ecgRecords.map((record, index) => (
                <div
                  key={record.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-all duration-200 gap-4 animate-fade-in-up"
                  style={{ animationDelay: `${(index + 3) * 100}ms` }}
                >
                  {/* Patient Info */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-heart-red to-heart-pink flex items-center justify-center text-white font-bold">
                      {record.patient.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{record.patient}</p>
                      <p className="text-sm text-muted-foreground">
                        {record.id} • {record.date}
                      </p>
                    </div>
                  </div>

                  {/* Result / Confidence / Actions */}
                  <div className="flex items-center gap-4 sm:gap-6">
                    <div className="text-right">
                      <span
                        className={`text-sm font-medium px-3 py-1 rounded-full ${
                          record.result.includes("Normal")
                            ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                            : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                        }`}
                      >
                        {record.result}
                      </span>

                      <p className="text-xs text-muted-foreground mt-1">
                        {record.confidence}% confidence
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <Button size="icon" variant="ghost" className="h-9 w-9 text-muted-foreground hover:text-heart-red">
                        <Eye size={18} />
                      </Button>

                      <Button size="icon" variant="ghost" className="h-9 w-9 text-muted-foreground hover:text-heart-pink">
                        <Download size={18} />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default ECGHistory;
