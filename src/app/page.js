'use client';

import {useState} from 'react';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);

  const handleLogin = async () => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const res = await fetch('https://eye.digital-matrix.krd/api/v1/auth/login', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email_or_phone: '9647504359181',
          credential_type: 'phone',
          password: 'Password@100',
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setResponse(data);
        console.log('Login successful:', data);

        // If you want to store the token:
        // if (data.token) {
        //   localStorage.setItem('auth_token', data.token);
        // }
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError(err.message || 'Network error occurred');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4'>
      <div className='bg-white rounded-2xl shadow-xl p-8 w-full max-w-md'>
        <h1 className='text-3xl font-bold text-gray-800 mb-6 text-center'>Login Demo</h1>

        <div className='mb-6'>
          <div className='bg-gray-50 rounded-lg p-4 mb-4'>
            <p className='text-sm text-gray-600 mb-1'>
              <span className='font-semibold'>Phone:</span> 9647504359181
            </p>
            <p className='text-sm text-gray-600'>
              <span className='font-semibold'>Password:</span> Password@100
            </p>
          </div>
        </div>

        <button
          onClick={handleLogin}
          disabled={loading}
          className='w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none'
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>

        {response && (
          <div className='mt-6 bg-green-50 border border-green-200 rounded-lg p-4'>
            <h3 className='text-green-800 font-semibold mb-2'>Login Successful!</h3>
            <pre className='text-xs text-green-700 overflow-auto max-h-48'>{JSON.stringify(response, null, 2)}</pre>
          </div>
        )}

        {error && (
          <div className='mt-6 bg-red-50 border border-red-200 rounded-lg p-4'>
            <h3 className='text-red-800 font-semibold mb-2'>Login Failed</h3>
            <p className='text-sm text-red-700'>{error}</p>
          </div>
        )}
      </div>
    </div>
  );
}
