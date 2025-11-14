import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User } from '../types';

type AuthContextType = {
  user: User | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUserInfo = async (accessToken: string) => {
    try {
      const response = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch user info');
      }

      const userData = await response.json();

      const user: User = {
        id: userData.id,
        email: userData.email,
        name: userData.name,
        picture: userData.picture,
      };

      localStorage.setItem('google_user', JSON.stringify(user));
      localStorage.setItem('google_access_token', accessToken);
      setUser(user);
    } catch (error) {
      console.error('Error fetching user info:', error);
      alert('Failed to get user information from Google.');
    }
  };

  useEffect(() => {
    // Check if user is already logged in
    const savedUser = localStorage.getItem('google_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Error parsing saved user:', error);
      }
    }
    setLoading(false);

    // Listen for OAuth callback messages
    const handleMessage = async (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;

      if (event.data.type === 'GOOGLE_AUTH_SUCCESS') {
        const { access_token } = event.data;
        await fetchUserInfo(access_token);
      }
    };

    window.addEventListener('message', handleMessage);

    // Check for access token in URL (for direct redirect flow)
    const hash = window.location.hash;
    if (hash.includes('access_token')) {
      const params = new URLSearchParams(hash.substring(1));
      const accessToken = params.get('access_token');
      if (accessToken) {
        fetchUserInfo(accessToken);
        // Clear hash from URL
        window.history.replaceState(null, '', window.location.pathname);
      }
    }

    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  const signInWithGoogle = async () => {
    // Skip authentication and directly create a user to proceed to dashboard
    const mockUser: User = {
      id: 'user-' + Math.random().toString(36).substr(2, 9),
      email: 'user@example.com',
      name: 'User',
      picture: '',
    };

    localStorage.setItem('google_user', JSON.stringify(mockUser));
    setUser(mockUser);
  };

  const signOut = () => {
    localStorage.removeItem('google_user');
    localStorage.removeItem('google_access_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signInWithGoogle, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
