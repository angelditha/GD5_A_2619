'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AuthFromWrapper from '../../components/AuthFromWrapper';
import SocialAuth from '../../components/SocialAuth';
import Link from 'next/link';
import { toast } from 'react-toastify';
import { FiEye, FiEyeOff, FiRefreshCw } from "react-icons/fi";

interface LoginFormData {
  email: string;
  password: string;
  captchaInput: string;
  rememberMe?: boolean;
}

interface ErrorObject {
  email?: string;
  password?: string;
  captcha?: string;
}

const generateCaptcha = () => {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < 5; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result;
};

// ✅ GANTI SESUAI NPM KAMU
const NPM = '231712619';

const LoginPage = () => {
  const router = useRouter();

  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
    captchaInput: '',
  });

  const [errors, setErrors] = useState<ErrorObject>({});
  const [chance, setChance] = useState(3);
  const [showPassword, setShowPassword] = useState(false);
  const [captchaText, setCaptchaText] = useState('');

  // ✅ FIX: pindahkan useEffect ke dalam component
  useEffect(() => {
    setCaptchaText(generateCaptcha());
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (chance === 0) {
      toast.error('Kesempatan login habis!', { theme: 'dark', position: 'top-right' });
      return;
    }

    const newErrors: ErrorObject = {};

    // ✅ VALIDASI EMAIL
    if (!formData.email.trim()) {
      newErrors.email = 'Email tidak boleh kosong';
    } else if (formData.email !== `${NPM}@gmail.com`) {
      newErrors.email = 'Email harus sesuai NPM';
    }

    // ✅ VALIDASI PASSWORD
    if (!formData.password.trim()) {
      newErrors.password = 'Password tidak boleh kosong';
    } else if (formData.password !== NPM) {
      newErrors.password = 'Password harus sesuai NPM';
    }

    // CAPTCHA
    if (!formData.captchaInput.trim()) {
      newErrors.captcha = 'Captcha belum diisi';
    } else if (formData.captchaInput !== captchaText) {
      newErrors.captcha = 'Captcha salah';
    }

    // ❌ ERROR → KURANGI KESEMPATAN
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);

      const newChance = Math.max(chance - 1, 0);
      setChance(newChance);

      toast.error(`Login Gagal! Sisa kesempatan: ${newChance}`, {
        theme: 'dark',
        position: 'top-right',
      });

      return;
    }

    // ✅ SUCCESS
    localStorage.setItem("isLogin", "true");

    toast.success('Login Berhasil!', { theme: 'dark', position: 'top-right' });
    router.push('/home');
  };

  return (
    <AuthFromWrapper title="Login">

      <p className="text-center text-sm text-gray-500 mb-2">
        Sisa kesempatan: {chance}
      </p>

      <form onSubmit={handleSubmit} className="space-y-5 w-full">

        {/* EMAIL */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Email</label>
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-4 py-2.5 rounded-lg border ${
              errors.email ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Masukan email"
          />
          {errors.email && <p className="text-red-600 text-sm italic">{errors.email}</p>}
        </div>

        {/* PASSWORD */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Password</label>

          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={`w-full px-4 py-2.5 rounded-lg border ${
                errors.password ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Masukan password"
            />
            <span
              className="absolute right-3 top-2.5 cursor-pointer text-gray-500"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </span>
          </div>

          {errors.password && <p className="text-red-600 text-sm italic">{errors.password}</p>}
        </div>

        {/* REMEMBER */}
        <div className="flex items-center justify-between mt-2">
          <label className="flex items-center text-sm text-gray-700">
            <input
              type="checkbox"
              name="rememberMe"
              checked={formData.rememberMe || false}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  rememberMe: e.target.checked,
                }))
              }
              className="mr-2 h-4 w-4"
            />
            Ingat Saya
          </label>

          <Link href="/auth/forgot-password" className="text-blue-600 text-sm font-semibold">
            Forgot Password?
          </Link>
        </div>

        {/* CAPTCHA */}
        <div className="space-y-2">
          <div className="flex items-center space-x-3">
            <span className="text-sm font-medium">Captcha:</span>
            <span className="font-mono font-bold bg-gray-100 px-3 py-1 rounded">
              {captchaText}
            </span>

            <button
              type="button"
              onClick={() => setCaptchaText(generateCaptcha())}
              className="text-blue-500"
            >
              <FiRefreshCw size={18} />
            </button>
          </div>

          <input
            name="captchaInput"
            value={formData.captchaInput}
            onChange={handleChange}
            className={`w-full px-4 py-2.5 rounded-lg border ${
              errors.captcha ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Masukan captcha"
          />

          {errors.captcha && <p className="text-red-600 text-sm italic">{errors.captcha}</p>}
        </div>

        {/* SIGN IN */}
        <button
          type="submit"
          disabled={chance === 0}
          className={`w-full text-white font-semibold py-2.5 px-4 rounded-lg ${
            chance === 0 ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          Sign In
        </button>

        {/* RESET */}
        <button
          type="button"
          onClick={() => {
            setChance(3);
            toast.success('Kesempatan login berhasil direset!', {
              theme: 'dark',
              position: 'top-right',
            });
          }}
          disabled={chance !== 0}
          className={`w-full text-white font-semibold py-2.5 px-4 rounded-lg ${
            chance === 0 ? 'bg-green-500' : 'bg-gray-400'
          }`}
        >
          Reset Kesempatan
        </button>

        <SocialAuth />

        <p className="mt-6 text-center text-sm text-gray-600">
          Tidak punya akun?{' '}
          <Link href="/auth/register" className="text-blue-600 font-semibold">
            Daftar
          </Link>
        </p>

      </form>
    </AuthFromWrapper>
  );
};

export default LoginPage;