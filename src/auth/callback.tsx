import { useEffect } from 'react';

export function AuthCallback() {
  useEffect(() => {
    // Extract access token from URL hash (OAuth implicit flow uses hash)
    const hash = window.location.hash;
    const search = window.location.search;
    const fullUrl = window.location.href;
    
    console.log('=== OAuth Callback Debug ===');
    console.log('Full URL:', fullUrl);
    console.log('Hash:', hash);
    console.log('Search params:', search);
    
    // Try hash first (implicit flow)
    let params = new URLSearchParams(hash.substring(1));
    let accessToken = params.get('access_token');
    let error = params.get('error');
    let errorDescription = params.get('error_description');
    
    // If not in hash, try search params (authorization code flow)
    if (!accessToken && !error && search) {
      params = new URLSearchParams(search.substring(1));
      accessToken = params.get('access_token');
      error = params.get('error');
      errorDescription = params.get('error_description');
    }

    // Log all parameters for debugging
    console.log('All parameters from hash:');
    new URLSearchParams(hash.substring(1)).forEach((value, key) => {
      console.log(`  ${key}: ${value.substring(0, 50)}${value.length > 50 ? '...' : ''}`);
    });
    
    if (search) {
      console.log('All parameters from search:');
      new URLSearchParams(search.substring(1)).forEach((value, key) => {
        console.log(`  ${key}: ${value.substring(0, 50)}${value.length > 50 ? '...' : ''}`);
      });
    }

    if (error) {
      console.error('OAuth error:', error);
      console.error('Error description:', errorDescription);
      alert(`Authentication error: ${error}${errorDescription ? ` - ${errorDescription}` : ''}`);
      window.location.href = '/';
      return;
    }

    if (accessToken) {
      console.log('Access token received, fetching user info...');
      
      // Fetch user info from Google - try query parameter first (works better with CORS)
      fetch(`https://www.googleapis.com/oauth2/v2/userinfo?access_token=${encodeURIComponent(accessToken)}`, {
        method: 'GET',
        mode: 'cors',
      })
        .then(async (response) => {
          console.log('Response status:', response.status);
          if (!response.ok) {
            const errorText = await response.text();
            console.error('Error response:', errorText);
            throw new Error(`Failed to fetch user info: ${response.status} ${errorText}`);
          }
          return response.json();
        })
        .then((userData) => {
          console.log('User data received:', userData);
          
          const user = {
            id: userData.id || userData.sub || 'unknown',
            email: userData.email || '',
            name: userData.name || userData.email || 'User',
            picture: userData.picture || '',
          };

          // Store user and token
          localStorage.setItem('google_user', JSON.stringify(user));
          localStorage.setItem('google_access_token', accessToken);

          // Clear hash and redirect to home
          window.location.hash = '';
          window.location.href = '/';
        })
        .catch((error) => {
          console.error('Error fetching user info:', error);
          console.error('Error details:', {
            message: error.message,
            stack: error.stack,
          });
          alert(`Failed to get user information from Google: ${error.message}`);
          window.location.href = '/';
        });
    } else {
      console.error('No access token received in URL hash:', hash);
      alert('No access token received from Google. Please try again.');
      window.location.href = '/';
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="text-center">
        <p className="text-gray-600">Completing sign in...</p>
      </div>
    </div>
  );
}

