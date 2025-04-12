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
export default function SignUpForm({ setLoading }) {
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
      const res = await register(username, email, password);
      if (res.data) {
        // if (!res.data.data.user.isVerified) {
        //   setShowVerificationModal(true);
        //   return;
        // }
        toast.success(res.data.message);
        const response = await fetch('/api/set-token', {
          method: 'POST',
          body: JSON.stringify({ token: res.data.data.token }),
        });
        const responseData = await response.json();

        if (!responseData.data) {
          toast.error('Something went wrong');
          return;
        }

        if (responseData.data.data.user) {
          await checkToken();
          router.push('/dashboard');
        }

        // if (res.data.data.user.role === 'admin') {
        //   router.push('/admin');
        // } else {
        //   if (!res.data.data.user.twoFAVerified) {
        //     router.push('/code-verification');
        //   } else if (res.data.data.user.remainingCredits > 0) {
        //     router.push('/dashboard/search');
        //   } else {
        //     router.push('/dashboard');
        //   }
        // }
        router.push('/dashboard');
      }
    } catch (error) {
      console.log(error);
      toast.error('Sign-up failed:', error);
      // if (error.response?.status === 403) {
      //   if (
      //     error.response.data.message === 'Please use a valid company email'
      //   ) {
      //     toast.error(t.SignUpPage.form.errorEmail);
      //   } else if (
      //     error.response.data.message === 'User already exist with this email'
      //   ) {
      //     toast.error(t.SignUpPage.form.errorEmailAlreadyExists);
      //   } else {
      //     toast.error(
      //       t.SignUpPage.genericError ||
      //         'Failed to create account. Please try again.'
      //     );
      //   }
      // } else {
      //   setError(
      //     t.SignUpPage.genericError ||
      //       'Failed to create account. Please try again.'
      //   );
      // }
    } finally {
      setLoading(false);
    }
  };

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
