// import React, { useEffect, useState } from 'react';
// import Container from '@mui/material/Container';
// import Paper from '@mui/material/Paper';
// import Typography from '@mui/material/Typography';
// import TextField from '@mui/material/TextField';
// import Button from '@mui/material/Button';
// import List from '@mui/material/List';
// import ListItem from '@mui/material/ListItem';
// import ListItemText from '@mui/material/ListItemText';
// import { api } from '../services/api';

// export default function PatientHistory() {
//   const [list, setList] = useState([]);
//   const [form, setForm] = useState({ name: "", age: "", gender: "", notes: "" });

//   async function load() {
//     const res = await api.get('/patients');
//     setList(res);
//   }

//   async function submit(e) {
//     e.preventDefault();
//     await api.post('/patients', form);
//     setForm({ name: "", age: "", gender: "", notes: "" });
//     load();
//   }

//   useEffect(() => { load(); }, []);

//   return (
//     <Container sx={{ mt: 4 }}>
//       <Paper sx={{ p: 3 }}>
//         <Typography variant="h6">Patient History</Typography>

//         <form onSubmit={submit} style={{ display: 'grid', gap: 10, marginTop: 16 }}>
//           <TextField label="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
//           <TextField label="Age" value={form.age} onChange={e => setForm({ ...form, age: e.target.value })} />
//           <TextField label="Gender" value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value })} />
//           <TextField label="Notes" multiline minRows={2} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
//           <Button type="submit" variant="contained">Add Patient</Button>
//         </form>

//         <List sx={{ mt: 2 }}>
//           {list.map(p => (
//             <ListItem key={p._id}>
//               <ListItemText primary={p.name} secondary={`${p.gender} • ${p.age} • ${p.notes}`} />
//             </ListItem>
//           ))}
//         </List>
//       </Paper>
//     </Container>
//   );
// }
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import NavBar from "../components/NavBar";
import FlowingBackground from "../components/FlowingBackground";
import HeartIcon from "../components/HeartIcon";
import { Users, Search, Plus, User, Phone, Mail, Calendar } from "lucide-react";

const PatientHistory = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const patients = [
    { id: "P-001", name: "John Doe", age: 45, gender: "Male", phone: "+1 234 567 890", email: "john@email.com", lastVisit: "2024-01-15" },
    { id: "P-002", name: "Jane Smith", age: 52, gender: "Female", phone: "+1 234 567 891", email: "jane@email.com", lastVisit: "2024-01-14" },
    { id: "P-003", name: "Mike Johnson", age: 38, gender: "Male", phone: "+1 234 567 892", email: "mike@email.com", lastVisit: "2024-01-14" },
    { id: "P-004", name: "Sarah Williams", age: 61, gender: "Female", phone: "+1 234 567 893", email: "sarah@email.com", lastVisit: "2024-01-13" },
  ];

  return (
    <div className="min-h-screen relative">
      <FlowingBackground />
      <NavBar />

      <main className="container mx-auto px-4 pt-24 pb-12 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 animate-fade-in-up">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <HeartIcon size={32} />
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                Patient <span className="text-gradient-heart">History</span>
              </h1>
            </div>
            <p className="text-muted-foreground text-lg">
              <span className="font-extrabold text-foreground">Easy to Use</span> — Manage your patient records
            </p>
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-heart-red to-heart-pink hover:opacity-90 text-white shadow-lg shadow-heart-red/25">
                <Plus className="mr-2 h-4 w-4" />
                Add Patient
              </Button>
            </DialogTrigger>
            <DialogContent className="glass">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <User className="text-heart-red" />
                  Add New Patient
                </DialogTitle>
                <DialogDescription>
                  Enter patient details to create a new record
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="John Doe" className="bg-background/50" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input id="age" type="number" placeholder="45" className="bg-background/50" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender</Label>
                    <Input id="gender" placeholder="Male/Female" className="bg-background/50" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" placeholder="+1 234 567 890" className="bg-background/50" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="patient@email.com" className="bg-background/50" />
                </div>

                <Button
                  className="w-full bg-gradient-to-r from-heart-red to-heart-pink hover:opacity-90 text-white"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Save Patient
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Search */}
        <Card className="glass border-border/50 mb-6 animate-fade-in-up animation-delay-100">
          <CardContent className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search patients by name, ID, or email..."
                className="pl-10 bg-background/50"
              />
            </div>
          </CardContent>
        </Card>

        {/* Patient Grid */}
        <div className="grid md:grid-cols-2 gap-4">
          {patients.map((patient, index) => (
            <Card
              key={patient.id}
              className="glass border-border/50 hover:shadow-xl hover:shadow-heart-red/10 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${(index + 2) * 100}ms` }}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-heart-red to-heart-coral flex items-center justify-center text-white font-bold text-lg">
                      {patient.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <CardTitle className="text-lg">{patient.name}</CardTitle>
                      <CardDescription>{patient.id} • {patient.age} yrs • {patient.gender}</CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone size={14} />
                  {patient.phone}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail size={14} />
                  {patient.email}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar size={14} />
                  Last visit: {patient.lastVisit}
                </div>

                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1 border-heart-pink/50 text-heart-pink hover:bg-heart-pink/10">
                    View History
                  </Button>
                  <Button size="sm" className="flex-1 bg-gradient-to-r from-heart-red to-heart-pink hover:opacity-90 text-white">
                    Check ECG
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default PatientHistory;
