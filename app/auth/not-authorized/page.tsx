'use client';

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function NotAuthorizedPage() {
  const router = useRouter();

  // ✅ OPTIONAL: auto redirect (aman, tidak wajib tapi bagus)
  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/auth/login");
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center from-blue-400 to-purple-500">
      <div className="bg-white p-6 rounded-xl shadow-lg text-center">
        
        <h1 className="text-xl font-bold text-red-500">
          Anda belum login
        </h1>

        <p className="text-sm text-gray-500 mt-2">
          Silakan login terlebih dahulu
        </p>

        <button
          onClick={() => router.push("/auth/login")}
          className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          Kembali ke Login
        </button>

      </div>
    </div>
  );
}