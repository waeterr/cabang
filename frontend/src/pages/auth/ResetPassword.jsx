import { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Lock, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import { resetPassword } from '../../api/auth';
import AmbientBackground from '../../components/common/AmbientBackground';
import './Auth.css';

const ResetPassword = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = useMemo(() => searchParams.get('token') || '', [searchParams]);
  const email = useMemo(() => searchParams.get('email') || '', [searchParams]);

  const [formData, setFormData] = useState({
    password: '',
    password_confirmation: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.password_confirmation) {
      toast.error('Konfirmasi kata sandi tidak sama');
      return;
    }

    setIsLoading(true);

    try {
      const data = await resetPassword({
        email,
        token,
        password: formData.password,
        password_confirmation: formData.password_confirmation,
      });
      toast.success(data?.message || 'Kata sandi berhasil diubah.');
      navigate('/login', { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Tautan reset tidak valid atau sudah kedaluwarsa.');
    } finally {
      setIsLoading(false);
    }
  };

  const isLinkValid = Boolean(token && email);

  return (
    <div className="auth-page">
      <AmbientBackground />

      <Link to="/login" className="auth-back-link">
        <ArrowRight size={20} style={{ transform: 'rotate(180deg)' }} />
        <span>Kembali ke halaman masuk</span>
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
              <ShieldCheck size={32} />
            </motion.div>
            <h1 className="auth-title">Buat Kata Sandi Baru</h1>
            <p className="auth-subtitle">
              {email ? `Untuk akun ${email}` : 'Tautan reset tidak lengkap'}
            </p>
          </div>

          {isLinkValid ? (
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label htmlFor="password" className="form-label">
                  Kata Sandi Baru
                </label>
                <div className="input-wrapper">
                  <Lock className="input-icon" size={18} />
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Minimal 8 karakter"
                    className="form-input"
                    required
                    minLength={8}
                    autoComplete="new-password"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="password_confirmation" className="form-label">
                  Konfirmasi Kata Sandi
                </label>
                <div className="input-wrapper">
                  <Lock className="input-icon" size={18} />
                  <input
                    type="password"
                    id="password_confirmation"
                    name="password_confirmation"
                    value={formData.password_confirmation}
                    onChange={handleChange}
                    placeholder="Ulangi kata sandi baru"
                    className="form-input"
                    required
                    minLength={8}
                    autoComplete="new-password"
                  />
                </div>
              </div>

              <button type="submit" className="auth-submit" disabled={isLoading}>
                {isLoading ? (
                  <span>Menyimpan...</span>
                ) : (
                  <>
                    <span>Simpan Kata Sandi</span>
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="auth-notice">
              <p>
                Tautan reset tidak lengkap atau sudah kedaluwarsa. Silakan minta
                tautan baru.
              </p>
              <Link to="/forgot-password" className="auth-link">
                Minta tautan baru
              </Link>
            </div>
          )}

          <div className="auth-footer">
            <p className="auth-footer-text">
              Sudah punya kata sandi baru?{' '}
              <Link to="/login" className="auth-link">
                Masuk
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ResetPassword;
