import React, { useState } from 'react';
import { useAuth } from '../auth/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, Loader2, AlertCircle, Eye, EyeOff } from 'lucide-react';
import api from '../api/axios'; // Tu instancia de axios configurada

const Login: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  
  const [email, setEmail] = useState('admin@miapp.com.py');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      //const response = await api.post('/login', { email, password });
      const response = {
        data: {
          "token": "67|Df8otKwEN16u3LYb4AhnYbdFOsQfFZkkA0kmA3Q8baf409ea",
          "user": {
            "id": 1,
            "name": "Maria Pedraza",
            "email": "admin@miapp.com.py",
            "email_verified_at": null,
            "created_at": "2026-01-13T00:22:56.000000Z",
            "updated_at": "2026-01-13T00:22:56.000000Z"
          },
          "token_type": "Bearer"
        }
      };

      const { token, user } = response.data;      
      login(token, user);
      navigate('/servicios-clientes');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Credenciales inválidas. Intente de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a] p-4 relative overflow-hidden">
      {/* Decoración de fondo inspirada en tu Sidebar */}
      <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-brand/10 rounded-full blur-3xl" />
      <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-brand/5 rounded-full blur-3xl" />

      <div className="w-full max-w-md animate-in fade-in zoom-in duration-300">
        {/* Card Principal */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200">
          
          {/* Header del Login con tu Logo Estilo Sidebar */}
          <div className="p-8 text-center bg-slate-50 border-b border-slate-100">
            <div className="inline-flex items-center justify-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-lg bg-brand flex items-center justify-center shadow-[0_0_20px_rgba(43,215,145,0.3)]">
                <div className="h-4 w-4 bg-white rounded-full" />
              </div>
              <span className="text-slate-900 text-2xl font-bold tracking-tight"># 724 Admin</span>
            </div>
            <h2 className="text-xl font-bold text-slate-800">¡Bienvenido de nuevo!</h2>
            <p className="text-slate-500 text-sm mt-1">Ingresa tus credenciales para acceder</p>
          </div>

          <div className="p-8">
            {error && (
              <div className="mb-6 flex items-center gap-3 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-sm animate-in slide-in-from-top-2">
                <AlertCircle size={20} className="shrink-0" />
                <p>{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Campo Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@ueno.com.py"
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all text-slate-700"
                  />
                </div>
              </div>

              {/* Campo Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Contraseña</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type={showPassword ? 'text' : 'password'} 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all text-slate-700"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Botón Acceder */}
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-brand-dark text-white py-4 rounded-xl font-bold shadow-lg shadow-brand/20 hover:bg-brand hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    <span>Autenticando...</span>
                  </>
                ) : (
                  <span>Iniciar Sesión</span>
                )}
              </button>
            </form>
          </div>
          
          <div className="px-8 py-6 bg-slate-50 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-400 font-medium">
              &copy; 2026 #724 Services - v2.0.4
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;