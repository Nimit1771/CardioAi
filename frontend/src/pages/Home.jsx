import React from "react";
import NavBar from "../components/NavBar";
import FlowingBackground from "../components/FlowingBackground";
import HeartIcon from "../components/HeartIcon";
import CanvasWave from "../utils/CanvasWave";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "../components/ui/card";

import { Button } from "../components/ui/button";

import {
  Activity,
  History,
  Users,
  TrendingUp,
  CheckCircle,
  Clock
} from "lucide-react";

const Home = () => {
  const stats = [
    { label: "Total Patients", value: "1,247", icon: Users, color: "text-heart-red" },
    { label: "ECGs Analyzed", value: "3,892", icon: Activity, color: "text-heart-pink" },
    { label: "This Week", value: "156", icon: TrendingUp, color: "text-heart-coral" },
    { label: "Accuracy Rate", value: "98.5%", icon: CheckCircle, color: "text-green-500" },
  ];

  const recentActivity = [
    { patient: "John Doe", time: "2 mins ago", result: "Normal Sinus Rhythm" },
    { patient: "Jane Smith", time: "15 mins ago", result: "Atrial Fibrillation" },
    { patient: "Mike Johnson", time: "1 hour ago", result: "Normal Sinus Rhythm" },
  ];

  return (
    <div className="min-h-screen relative">
      <FlowingBackground />
      <NavBar />

      <main className="container mx-auto px-4 pt-24 pb-12 relative z-10">
        {/* Welcome Section */}
        <div className="mb-8 animate-fade-in-up">
          <div className="flex items-center gap-3 mb-2">
            <HeartIcon size={32} />
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              Welcome back, <span className="text-gradient-heart">Doctor</span>
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            <span className="font-extrabold text-foreground">Easy to Use</span> — Your AI-powered ECG analysis dashboard
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card
                key={stat.label}
                className="glass border-border/50 hover:shadow-lg hover:shadow-heart-red/10 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                      <p className="text-2xl md:text-3xl font-bold text-foreground">{stat.value}</p>
                    </div>
                    <div className={`p-2 rounded-lg bg-secondary ${stat.color}`}>
                      <Icon size={24} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="glass border-border/50 overflow-hidden group hover:shadow-xl hover:shadow-heart-red/10 transition-all duration-300 animate-fade-in-up animation-delay-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="text-heart-red" />
                Check ECG
              </CardTitle>
              <CardDescription>Upload and analyze ECG readings instantly with AI</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4 opacity-50">
                <CanvasWave className="h-16 text-heart-red" />
              </div>
              <Button asChild className="w-full bg-gradient-to-r from-heart-red to-heart-pink hover:opacity-90 text-white">
                <a href="/check-ecg">Start Analysis</a>
              </Button>
            </CardContent>
          </Card>

          <Card className="glass border-border/50 overflow-hidden group hover:shadow-xl hover:shadow-heart-pink/10 transition-all duration-300 animate-fade-in-up animation-delay-400">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="text-heart-pink" />
                Manage Patients
              </CardTitle>
              <CardDescription>Add new patients and view their complete history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-3 mb-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-heart-pink to-heart-coral flex items-center justify-center text-white text-sm font-medium border-2 border-background"
                    >
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <span className="text-sm text-muted-foreground self-center">+1,243 more</span>
              </div>
              <Button asChild variant="outline" className="w-full border-heart-pink/50 text-heart-pink hover:bg-heart-pink/10">
                <a href="/patient-history">View All Patients</a>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="glass border-border/50 animate-fade-in-up animation-delay-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="text-heart-coral" />
              Recent Activity
            </CardTitle>
            <CardDescription>Latest ECG analyses and patient updates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-heart-red to-heart-pink flex items-center justify-center text-white font-medium">
                      {activity.patient.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{activity.patient}</p>
                      <p className="text-sm text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>

                  <span
                    className={`text-sm font-medium px-3 py-1 rounded-full ${
                      activity.result.includes("Normal")
                        ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                        : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                    }`}
                  >
                    {activity.result}
                  </span>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-4 text-muted-foreground hover:text-foreground">
              <a href="/ecg-history">View All History →</a>
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Home;


