import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, KeyRound, Mail } from 'lucide-react';
import toast from 'react-hot-toast';
import { forgotPassword } from '../../api/auth';
import AmbientBackground from '../../components/common/AmbientBackground';
import './Auth.css';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const data = await forgotPassword(email);
      setIsSent(true);
      toast.success(data?.message || 'Tautan reset telah dikirim jika email terdaftar.');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal mengirim tautan reset.');
    } finally {
      setIsLoading(false);
    }
  };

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
              <KeyRound size={32} />
            </motion.div>
            <h1 className="auth-title">Lupa Kata Sandi</h1>
            <p className="auth-subtitle">
              Masukkan email akun Anda untuk menerima tautan reset
            </p>
          </div>

          {isSent ? (
            <div className="auth-notice">
              <p>
                Jika email <strong>{email}</strong> terdaftar, tautan reset kata sandi
                sudah dikirim. Periksa kotak masuk atau folder spam Anda.
              </p>
              <Link to="/login" className="auth-link">
                Kembali ke halaman masuk
              </Link>
            </div>
          ) : (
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
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@students.undip.ac.id"
                    className="form-input"
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              <button type="submit" className="auth-submit" disabled={isLoading}>
                {isLoading ? (
                  <span>Mengirim...</span>
                ) : (
                  <>
                    <span>Kirim Tautan Reset</span>
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>
          )}

          <div className="auth-footer">
            <p className="auth-footer-text">
              Ingat kata sandi Anda?{' '}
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

export default ForgotPassword;
