
import React, { useState, useEffect } from 'react';
import { Screen, User, Team, Match, PlayerStats } from './types';
import BottomNav from './components/BottomNav';
import Header from './components/Header';
import HomeScreen from './screens/HomeScreen';
import ClassificationScreen from './screens/ClassificationScreen';
import RoundsScreen from './screens/RoundsScreen';
import VotingScreen from './screens/VotingScreen';
import MediaScreen from './screens/MediaScreen';
import CommunityScreen from './screens/CommunityScreen';
import LoginScreen from './screens/LoginScreen';
import AdminScreen from './screens/AdminScreen';
import { mockUser, mockTeams, mockMatches, mockPlayerStats } from './services/mockData';

const App: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState<Screen>(Screen.Home);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [showAdmin, setShowAdmin] = useState(false);
  const [teams, setTeams] = useState<Team[]>(mockTeams);
  const [matches, setMatches] = useState<Match[]>(mockMatches);
  const [playerStats, setPlayerStats] = useState<PlayerStats[]>(mockPlayerStats);

  // Simulate auto-login for development
  useEffect(() => {
    setCurrentUser(mockUser);
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };
  
  const handleLogout = () => {
    setCurrentUser(null);
    setShowAdmin(false);
    setActiveScreen(Screen.Home);
  };

  const handleUpdateMatchScore = (matchId: string, scoreA: number, scoreB: number) => {
    const matchToUpdate = matches.find(m => m.id === matchId);
    
    // For simplicity, prevent updating already finished matches to avoid complex stat reversal logic.
    if (!matchToUpdate || matchToUpdate.status === 'finished') {
        alert("Esta partida já foi finalizada ou não foi encontrada.");
        return;
    }

    // Update matches state
    const updatedMatches = matches.map(m => 
        m.id === matchId ? { ...m, scoreA, scoreB, status: 'finished' as 'finished' } : m
    );

    // Update teams state
    const teamA = teams.find(t => t.id === matchToUpdate.teamAId);
    const teamB = teams.find(t => t.id === matchToUpdate.teamBId);

    if (!teamA || !teamB) return;

    const newTeamA = { ...teamA, gamesPlayed: teamA.gamesPlayed + 1 };
    const newTeamB = { ...teamB, gamesPlayed: teamB.gamesPlayed + 1 };

    newTeamA.goalsFor += scoreA;
    newTeamA.goalsAgainst += scoreB;
    newTeamB.goalsFor += scoreB;
    newTeamB.goalsAgainst += scoreA;

    if (scoreA > scoreB) { // Team A wins
        newTeamA.wins += 1;
        newTeamA.points += 3;
        newTeamB.losses += 1;
    } else if (scoreB > scoreA) { // Team B wins
        newTeamB.wins += 1;
        newTeamB.points += 3;
        newTeamA.losses += 1;
    } else { // Draw
        newTeamA.draws += 1;
        newTeamA.points += 1;
        newTeamB.draws += 1;
        newTeamB.points += 1;
    }

    const finalTeams = teams.map(t => {
        if (t.id === newTeamA.id) return newTeamA;
        if (t.id === newTeamB.id) return newTeamB;
        return t;
    });

    setMatches(updatedMatches);
    setTeams(finalTeams);
  };

  const renderScreen = () => {
    if (showAdmin) {
      return <AdminScreen />;
    }
    switch (activeScreen) {
      case Screen.Home:
        return <HomeScreen setActiveScreen={setActiveScreen} matches={matches} teams={teams} playerStats={playerStats} />;
      case Screen.Classification:
        return <ClassificationScreen teams={teams} />;
      case Screen.Rounds:
        return <RoundsScreen user={currentUser} matches={matches} teams={teams} onUpdateScore={handleUpdateMatchScore} />;
      case Screen.Voting:
        return <VotingScreen />;
      case Screen.Media:
        return <MediaScreen />;
      case Screen.Community:
        return <CommunityScreen user={currentUser} />;
      default:
        return <HomeScreen setActiveScreen={setActiveScreen} matches={matches} teams={teams} playerStats={playerStats} />;
    }
  };

  if (!currentUser) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="bg-black min-h-screen flex justify-center">
      <div className="w-full max-w-md bg-[#1A1A1A] text-white flex flex-col relative">
        <Header user={currentUser} onLogout={handleLogout} onAdminToggle={() => setShowAdmin(!showAdmin)} showAdmin={showAdmin} />
        <main className="flex-grow overflow-y-auto pb-20 px-4">
          {renderScreen()}
        </main>
        {!showAdmin && <BottomNav activeScreen={activeScreen} setActiveScreen={setActiveScreen} />}
      </div>
    </div>
  );
};

export default App;
