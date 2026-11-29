import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogIn, Mail, Lock, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { login } from '../../api/auth';
import useAuthStore from '../../store/authStore';
import AmbientBackground from '../../components/common/AmbientBackground';
import './Auth.css';

const Login = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const setAuth = useAuthStore((state) => state.setAuth);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const verified = searchParams.get('verified');
    if (verified === '1') {
      toast.success('Email berhasil diverifikasi. Silakan masuk.');
    } else if (verified === 'invalid') {
      toast.error('Tautan verifikasi tidak valid atau kedaluwarsa.');
    }
  }, [searchParams]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { user, token } = await login(formData);

      setAuth(user, token);
      toast.success(`Selamat datang kembali, ${user.name}!`);

      if (user.role === 'admin') {
        navigate('/admin/dashboard');
      } else if (user.is_verified && user.verification_status === 'approved') {
        navigate('/dashboard');
      } else {
        navigate('/verification-pending');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal masuk. Silakan coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <AmbientBackground />

      <Link to="/" className="auth-back-link">
        <ArrowRight size={20} style={{ transform: 'rotate(180deg)' }} />
        <span>Kembali ke Beranda</span>
      </Link>

      <div className="auth-container">
        <motion.div
          className="auth-card"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="auth-header">
            <motion.div
              className="auth-icon"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2, type: 'spring' }}
            >
              <LogIn size={32} />
            </motion.div>
            <h1 className="auth-title">Selamat Datang Kembali</h1>
            <p className="auth-subtitle">Masuk untuk melanjutkan ke CaBang</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Alamat Email
              </label>
              <div className="input-wrapper">
                <Mail className="input-icon" size={18} />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="nama@students.undip.ac.id"
                  className="form-input"
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">
                Kata Sandi
              </label>
              <div className="input-wrapper">
                <Lock className="input-icon" size={18} />
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Masukkan kata sandi"
                  className="form-input"
                  required
                  autoComplete="current-password"
                />
              </div>
            </div>

            <div className="auth-inline-row">
              <Link to="/forgot-password" className="auth-link auth-inline-link">
                Lupa kata sandi?
              </Link>
            </div>

            <button
              type="submit"
              className="auth-submit"
              disabled={isLoading}
            >
              {isLoading ? (
                <span>Sedang masuk...</span>
              ) : (
                <>
                  <span>Masuk</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="auth-footer">
            <p className="auth-footer-text">
              Belum punya akun?{' '}
              <Link to="/register" className="auth-link">
                Daftar sekarang
              </Link>
            </p>
          </div>
        </motion.div>

        <motion.div
          className="auth-info"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="info-title">
            Barang Hilang
            <br />
            <span className="text-gradient">Lebih Mudah</span>
          </h2>
          <p className="info-description">
            CaBang membantu Anda menemukan kembali barang hilang dengan cepat dan mudah.
            Bergabunglah dengan komunitas UNDIP untuk kampus yang lebih baik.
          </p>
          <div className="info-features">
            <div className="info-feature">
              <div className="feature-dot" />
              <span>Pelaporan barang cepat</span>
            </div>
            <div className="info-feature">
              <div className="feature-dot" />
              <span>Notifikasi status laporan</span>
            </div>
            <div className="info-feature">
              <div className="feature-dot" />
              <span>Verifikasi KTM yang aman</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
