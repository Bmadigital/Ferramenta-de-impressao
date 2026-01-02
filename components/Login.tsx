
import React, { useState } from 'react';
import { User, Lock, Eye, EyeOff } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (user && pass) {
      onLogin();
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-slate-50">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-10 space-y-8 border border-slate-100">
        <div className="flex flex-col items-center">
          <div className="mb-6">
             <img src="https://i.ibb.co/VYvG7zW/logo-hortimais.png" alt="HortiMais Logo" className="h-24 object-contain" />
          </div>
          <div className="text-center">
            <h1 className="text-3xl font-black text-slate-800 tracking-tight">HORTIMAIS</h1>
            <p className="text-slate-500 font-bold uppercase text-xs tracking-[0.2em] mt-1">Placas de Ofertas</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 ml-1">Usuário</label>
            <div className="relative group">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-green-600 transition-colors">
                <User size={20} />
              </span>
              <input
                type="text"
                required
                value={user}
                onChange={(e) => setUser(e.target.value)}
                placeholder="Seu usuário"
                className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all text-slate-700"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 ml-1">Senha</label>
            <div className="relative group">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-green-600 transition-colors">
                <Lock size={20} />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                placeholder="Sua senha"
                className="w-full pl-11 pr-12 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all text-slate-700"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <input type="checkbox" id="remember" className="w-4 h-4 rounded border-slate-300 text-green-600 focus:ring-green-500" />
            <label htmlFor="remember" className="text-sm text-slate-600 select-none">Lembrar login</label>
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-green-500/30 transition-all active:scale-[0.98] text-lg"
          >
            Acessar Sistema
          </button>
        </form>

        <p className="text-center text-[10px] text-slate-400 uppercase tracking-widest font-bold">
          © {new Date().getFullYear()} HortiMais Supermercados
        </p>
      </div>
    </div>
  );
};

export default Login;
