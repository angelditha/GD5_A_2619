'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AuthFormWrapper from '../../components/AuthFromWrapper';
import SocialAuth from '../../components/SocialAuth';
import { toast } from 'react-toastify';
import { FiEye, FiEyeOff, FiRefreshCw } from "react-icons/fi";

type RegisterFormData = {
  username: string;
  email: string;
  nomorTelp: string;
  password: string;
  confirmPassword: string;
  captcha: string;
};

const generateCaptcha = () => {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < 5; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result;
};

const RegisterPage = () => {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>();

  const [captchaText, setCaptchaText] = useState(generateCaptcha());
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [strength, setStrength] = useState(0);

  const password = watch('password', '');

  // 🔥 PASSWORD STRENGTH
  useEffect(() => {
    const score =
      (password.length > 7 ? 25 : 0) +
      (/[A-Z]/.test(password) ? 25 : 0) +
      (/[0-9]/.test(password) ? 25 : 0) +
      (/[^A-Za-z0-9]/.test(password) ? 25 : 0);

    setStrength(Math.min(score, 100));
  }, [password]);

  const onSubmit = (data: RegisterFormData) => {
    if (data.password !== data.confirmPassword) {
      toast.error('Konfirmasi password tidak cocok', { theme: 'dark' });
      return;
    }

    if (data.captcha !== captchaText) {
      toast.error('Captcha salah', { theme: 'dark' });
      return;
    }

    toast.success('Registrasi Berhasil!', {
      theme: 'dark',
      position: 'top-right',
    });

    router.push('/auth/login');
  };

  return (
    <AuthFormWrapper title="Register">

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 w-full">

        {/* USERNAME */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            Username <span className="text-xs">(3-8 karakter)</span>
          </label>
          <input
            {...register('username', {
              required: 'Username wajib diisi',
              minLength: { value: 3, message: 'Minimal 3 karakter' },
              maxLength: { value: 8, message: 'Maksimal 8 karakter' },
            })}
            className={`w-full px-4 py-2.5 rounded-lg border ${
              errors.username ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Masukkan username"
          />
          {errors.username && (
            <p className="text-red-600 text-sm italic">{errors.username.message}</p>
          )}
        </div>

        {/* EMAIL */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Email</label>
          <input
            {...register('email', {
              required: 'Email wajib diisi',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.(com|net|co)$/,
                message: 'Format email tidak valid',
              },
            })}
            className={`w-full px-4 py-2.5 rounded-lg border ${
              errors.email ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Masukkan email"
          />
          {errors.email && (
            <p className="text-red-600 text-sm italic">{errors.email.message}</p>
          )}
        </div>

        {/* NOMOR TELP */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Nomor Telepon</label>
          <input
            {...register('nomorTelp', {
              required: 'Nomor telepon wajib diisi',
              minLength: { value: 10, message: 'Minimal 10 digit' },
              pattern: {
                value: /^[0-9]+$/,
                message: 'Hanya boleh angka',
              },
            })}
            onInput={(e) => {
              e.currentTarget.value = e.currentTarget.value.replace(/[^0-9]/g, '');
            }}
            className={`w-full px-4 py-2.5 rounded-lg border ${
              errors.nomorTelp ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Masukkan nomor telepon"
          />
          {errors.nomorTelp && (
            <p className="text-red-600 text-sm italic">{errors.nomorTelp.message}</p>
          )}
        </div>

        {/* PASSWORD */}
        <div className="space-y-2 relative">
          <label className="text-sm font-medium text-gray-700">Password</label>

          <input
            type={showPassword ? 'text' : 'password'}
            {...register('password', {
              required: 'Password wajib diisi',
              minLength: { value: 8, message: 'Minimal 8 karakter' },
            })}
            className={`w-full px-4 py-2.5 rounded-lg border ${
              errors.password ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Masukkan password"
          />

          {/* ICON EYE */}
          <span
            className="absolute right-3 top-9 cursor-pointer text-gray-500"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
          </span>

          {/* STRENGTH */}
          <div className="mt-1">
            <div className="w-full h-2 bg-gray-200 rounded">
              <div
                className="h-2 bg-yellow-400 rounded"
                style={{ width: `${strength}%` }}
              />
            </div>
            <p className="text-sm">Strength: {strength}%</p>
          </div>

          {errors.password && (
            <p className="text-red-600 text-sm italic">{errors.password.message}</p>
          )}
        </div>

        {/* CONFIRM PASSWORD */}
        <div className="space-y-2 relative">
          <label className="text-sm font-medium text-gray-700">
            Konfirmasi Password
          </label>

          <input
            type={showConfirm ? 'text' : 'password'}
            {...register('confirmPassword', {
              required: 'Konfirmasi password wajib diisi',
            })}
            className={`w-full px-4 py-2.5 rounded-lg border ${
              errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Masukkan ulang password"
          />

          {/* ICON EYE */}
          <span
            className="absolute right-3 top-9 cursor-pointer text-gray-500"
            onClick={() => setShowConfirm(!showConfirm)}
          >
            {showConfirm ? <FiEyeOff size={18} /> : <FiEye size={18} />}
          </span>

          {errors.confirmPassword && (
            <p className="text-red-600 text-sm italic">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* CAPTCHA */}
        <div className="space-y-2">
          <div className="flex items-center space-x-3">
            <span className="text-sm font-medium">Captcha:</span>

            <span className="font-mono font-bold bg-gray-100 px-3 py-1 rounded">
              {captchaText}
            </span>

            {/* ICON REFRESH */}
            <button
              type="button"
              onClick={() => setCaptchaText(generateCaptcha())}
              className="text-blue-500"
            >
              <FiRefreshCw size={18} />
            </button>
          </div>

          <input
            {...register('captcha', { required: 'Captcha wajib diisi' })}
            className="w-full px-4 py-2.5 rounded-lg border border-gray-300"
            placeholder="Masukkan captcha"
          />

          {errors.captcha && (
            <p className="text-red-600 text-sm italic">{errors.captcha.message}</p>
          )}
        </div>

        {/* BUTTON */}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-lg"
        >
          Register
        </button>

        <SocialAuth />

      </form>

      <p className="mt-6 text-center text-sm text-gray-600">
        Sudah punya akun?{' '}
        <Link href="/auth/login" className="text-blue-600 font-semibold">
          Login
        </Link>
      </p>

    </AuthFormWrapper>
  );
};

export default RegisterPage;