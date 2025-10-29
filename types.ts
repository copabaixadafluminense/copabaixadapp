export enum Screen {
  Home = 'Home',
  Classification = 'Classification',
  Rounds = 'Rounds',
  Voting = 'Voting',
  Media = 'Media',
  Community = 'Community',
}

export type UserType = 'Atleta' | 'Torcedor' | 'Comissão Técnica' | 'Organizador';

export interface User {
  id: string;
  name: string;
  email: string;
  profilePicUrl: string;
  type: UserType;
  teamId?: string;
}

export interface Team {
  id: string;
  name: string;
  shieldUrl: string;
  points: number;
  gamesPlayed: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
}

export interface Match {
  id: string;
  round: number;
  date: string;
  time: string;
  location: string;
  teamAId: string;
  teamBId: string;
  scoreA: number | null;
  scoreB: number | null;
  status: 'scheduled' | 'finished';
}

export interface PlayerStats {
    id: string;
    name: string;
    teamId: string;
    profilePicUrl: string;
    goals: number;
    assists: number;
    saves: number;
}

export interface VoteCategory {
    id: string;
    title: string;
    candidates: {
        id: string;
        name: string;
        teamId: string;
        votes: number;
    }[];
}

export interface Message {
  id: string;
  userId: string;
  userName: string;
  userProfilePic: string;
  text: string;
  imageUrl?: string;
  timestamp: string;
  reactions?: { [emoji: string]: string[] };
  replies: Message[];
}

export interface MediaItem {
    id: string;
    type: 'photo' | 'video';
    url: string;
    thumbnailUrl: string;
    title: string;
    round: number;
}

export interface NewsArticle {
    id: string;
    title: string;
    imageUrl: string;
    content: string;
    date: string;
    category: 'Rodadas' | 'Destaques' | 'Eventos' | 'Ações Sociais';
}