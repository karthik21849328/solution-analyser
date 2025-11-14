import { useAuth } from './contexts/AuthContext';
import { LoginPage } from './components/LoginPage';
import { Dashboard } from './components/Dashboard';
import { AuthCallback } from './auth/callback';

function App() {
  const { user, loading } = useAuth();

  // Handle OAuth callback - check for any hash (Google OAuth returns token in hash)
  const hash = window.location.hash;
  const search = window.location.search;
  const fullUrl = window.location.href;
  const hasOAuthParams = hash.includes('access_token') || hash.includes('error') || hash.includes('token') || search.includes('code');
  
  console.log('App render - Full URL:', fullUrl);
  console.log('App render - Hash:', hash);
  console.log('App render - Search:', search);
  console.log('App render - Has OAuth params:', hasOAuthParams);
  
  // If we just came back from Google but have no params, there might be an issue
  if (hash === '' && search === '' && !user && !loading) {
    // Check if we're on the root path after a potential redirect
    const fromGoogle = sessionStorage.getItem('oauth_redirect_started');
    if (fromGoogle) {
      sessionStorage.removeItem('oauth_redirect_started');
      console.error('OAuth redirect completed but no token/error received. Check redirect URI configuration.');
      alert('OAuth redirect completed but no token received. Please verify the redirect URI in Google Cloud Console matches: ' + window.location.origin);
    }
  }
  
  if (hasOAuthParams) {
    console.log('Rendering AuthCallback component');
    return <AuthCallback />;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  return user ? <Dashboard /> : <LoginPage />;
}

export default App;
