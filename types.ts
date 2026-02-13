
export enum Category {
  GAMING = 'Gaming',
  CODING = 'Coding',
  STUDENT_LIFE = 'Student Life',
  CAREER = 'Career'
}

export interface Comment {
  id: string;
  username: string;
  text: string;
  isBot?: boolean;
}

export interface Post {
  id: string;
  author: string;
  content: string;
  category: Category;
  points: number;
  comments: Comment[];
  isTrending?: boolean;
  timestamp: string;
}

export interface UserProfile {
  name: string;
  selectedCategory: Category;
  isProfessionalMode: boolean;
  nicheFocus?: string;
}

export type AuthStatus = 'unauthenticated' | 'onboarding' | 'authenticated';
