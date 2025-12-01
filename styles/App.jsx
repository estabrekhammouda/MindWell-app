import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Survey from "./Components/Survey";
import "./Survey.css";
import "./GenderSelector.css";
import TherapistProfile from "./Components/TherapistProfile";
import EditPersonalInfo from "./Components/EditPersonalInfo";
import UserProfile from "./Components/UserProfile";
import EditPersonalInfoUser from "./Components/EditPersonalInfoUser";
import Journal from "./Components/Journal";
import RecommendationSystem from "./Components/RecommendationSystem";
import MoodTracker from "./Components/MoodTracker";
import LandingPage from "./Components/LandingPage";

function App() {
  const [moodHistory, setMoodHistory] = useState([]);

  const addMoodEntry = (newEntry) => {
    setMoodHistory([...moodHistory, newEntry]);
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Default route - You can change this to whatever you want as your landing page */}
        <Route path="/" element={<LandingPage />} />
        
        {/* User Profile Route */}
        <Route 
          path="/profile" 
          element={<UserProfile moodHistory={moodHistory} onAddMood={addMoodEntry} />} 
        />
        
        {/* Mood Tracker Route */}
        <Route 
          path="/moodtracker" 
          element={<MoodTracker moodHistory={moodHistory} onAddMood={addMoodEntry} />} 
        />
        
        {/* Other Routes */}
        <Route path="/survey" element={<Survey />} />
        <Route path="/therapist" element={<TherapistProfile />} />
        <Route path="/edit-therapist" element={<EditPersonalInfo />} />
        <Route path="/edit-user" element={<EditPersonalInfoUser />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/recommendations" element={ <RecommendationSystem />} />
        <Route path="/TherapistProfile" element={ <TherapistProfile />} />
        
        {/* Add a catch-all route for 404 pages */}
        <Route path="*" element={<UserProfile moodHistory={moodHistory} onAddMood={addMoodEntry} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;