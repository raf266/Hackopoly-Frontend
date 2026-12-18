// src/components/SignInForm/SignInForm.jsx

import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import TokenIcon from '../components/hackopoly/TokenIcon';
import './Auth.css';

import { signIn } from '../services/authService';


const SignInForm = ({ setUser }) => {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  function handleChange(event){
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event){
    event.preventDefault();
    try {
      const signedInUser = await signIn(formData);

      setUser(signedInUser);
      navigate('/dashboard');
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to sign in. Please try again.');
    }
  };

  return (
    <main className='auth'>
      <section className='auth__hero'>
        <p className='auth__kicker'>Welcome back</p>
        <h1>Sign in</h1>
        <p className='auth__line'>Take a seat at the table.</p>
        <div className='auth__cast' aria-hidden='true'>
          <TokenIcon token='lock' object className='auth__tok' />
          <TokenIcon token='horse' object className='auth__tok' />
          <TokenIcon token='worm' object className='auth__tok' />
        </div>
      </section>

      <section className='auth__card'>
        <form className='auth__form' autoComplete='off' onSubmit={handleSubmit}>
          <label htmlFor='username'>Username</label>
          <input
            type='text'
            autoComplete='off'
            id='username'
            value={formData.username}
            name='username'
            onChange={handleChange}
            required
          />
          <label htmlFor='password'>Password</label>
          <input
            type='password'
            autoComplete='off'
            id='password'
            value={formData.password}
            name='password'
            onChange={handleChange}
            required
          />
          <p className='auth__error' role='alert'>{error}</p>
          <div className='auth__buttons'>
            <button className='auth__pill auth__pill--dark'>Sign in</button>
            <button className='auth__pill' type='button' onClick={() => navigate('/')}>Cancel</button>
          </div>
        </form>
        <p className='auth__switch'>New here? <Link to='/sign-up'>Create an account</Link></p>
      </section>
    </main>
  );
};

export default SignInForm;
