// components/SignUpForm.js
'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { register } from '@/lib/api-clients/auth';
import GoogleButton from '@/components/ui/GoogleButton';
import InputField from '@/components/ui/InputField';
import Button from '@/components/ui/Button';
import Checkbox from '@/components/ui/Checkbox';
import toast from 'react-hot-toast';
import { useAuth } from '@/context/AuthContext';
import Loading from '@/components/Loading';

export default function SignUpForm() {
  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const router = useRouter();
  const { checkToken } = useAuth();

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    // if (!privacyConsent) {
    //   setError('Please accept the privacy policy.');
    //   return;
    // }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      const result = await register(username, email, password);
      if (!result?.data) {
        toast.error(result?.error || 'Something went wrong');
        return;
      }

      const response = await fetch('/api/set-token', {
        method: 'POST',
        body: JSON.stringify({ token: result.data.token }),
      });
      const responseData = await response.json();
      if (!responseData.data) {
        toast.error(responseData?.data?.error || 'Something went wrong');
        return;
      }

      toast.success(result?.message);
      router.push('/dashboard');
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div
      className='
        w-full max-w-md mx-auto bg-white rounded-md
        shadow-lg p-6
        border border-gray-200
        mt-8
        animate-fadeIn
      '
    >
      <h2 className='text-4xl font-bold text-center mb-6 text-blue-600'>
        Create an Account
      </h2>

      <form onSubmit={handleSignUp}>
        {error && (
          <div className='mb-4 p-3 bg-red-500 text-white rounded-md'>
            {error}
          </div>
        )}

        {successMessage && (
          <div className='mb-4 p-3 bg-green-500 text-white rounded-md'>
            {successMessage}
          </div>
        )}
        <InputField
          label='Name'
          id='name'
          type='text'
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <InputField
          label='Email'
          id='email'
          type='email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <InputField
          label='Password'
          id='password'
          type='password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <InputField
          label='Confirm Password'
          id='confirmPassword'
          type='password'
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        {/* <Checkbox
          label='I agree to the'
          linkHref='/privacy-policy'
          linkText='Privacy Policy'
          id='privacyConsent'
          name='privacyConsent'
          checked={privacyConsent}
          onChange={(e) => setPrivacyConsent(e.target.checked)}
          required
        /> */}

        <Button type='submit'>Sign Up</Button>
      </form>

      <div className='text-center mb-4 text-gray-500'>or</div>

      <div className='mt-4 text-center'>
        <p className='text-gray-600'>
          Already have an account?{' '}
          <a href='/login' className='text-blue-600 hover:underline'>
            Login
          </a>
        </p>
      </div>

      {/* <div className='flex items-center justify-center text-md cursor-pointer'>
        <GoogleButton onClick={handleGoogleSignUp} />
      </div> */}
    </div>
  );
}
