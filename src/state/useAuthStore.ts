import {create} from 'zustand';

type User = {
  id: string;
  displayName: string;
  isGuest: boolean;
};

type AuthState = {
  isAuthenticated: boolean;
  user?: User;
  signIn: (user: User) => void;
  signOut: () => void;
  signInAsGuest: (displayName: string) => void;
};

export const useAuthStore = create<AuthState>(set => ({
  isAuthenticated: false,
  user: undefined,
  signIn: user => set({isAuthenticated: true, user}),
  signOut: () => set({isAuthenticated: false, user: undefined}),
  signInAsGuest: displayName =>
    set({
      isAuthenticated: true,
      user: {id: 'guest', displayName, isGuest: true},
    }),
}));
