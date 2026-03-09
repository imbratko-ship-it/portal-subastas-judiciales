import { Link, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { Home, List, Calendar, Scale, Map } from 'lucide-react';

export function Navigation() {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-slate-900 text-slate-50 border-b border-slate-800 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3">
            <div className="bg-slate-800 p-2 rounded-lg">
              <Scale className="w-5 h-5 text-blue-400" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-none tracking-tight">Portal Nacional</span>
              <span className="text-xs text-slate-400 font-medium tracking-wide uppercase">de Subastas Judiciales</span>
            </div>
          </Link>
          
          <div className="flex items-center gap-2">
            <Link to="/">
              <Button variant={isActive('/') ? 'secondary' : 'ghost'} size="sm" className={`gap-2 ${isActive('/') ? 'bg-slate-800 text-white hover:bg-slate-700' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}>
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">Inicio</span>
              </Button>
            </Link>
            <Link to="/subastas">
              <Button variant={isActive('/subastas') ? 'secondary' : 'ghost'} size="sm" className={`gap-2 ${isActive('/subastas') ? 'bg-slate-800 text-white hover:bg-slate-700' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}>
                <List className="w-4 h-4" />
                <span className="hidden sm:inline">Buscar Subastas</span>
              </Button>
            </Link>
            <Link to="/calendario">
              <Button variant={isActive('/calendario') ? 'secondary' : 'ghost'} size="sm" className={`gap-2 ${isActive('/calendario') ? 'bg-slate-800 text-white hover:bg-slate-700' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}>
                <Calendar className="w-4 h-4" />
                <span className="hidden sm:inline">Calendario</span>
              </Button>
            </Link>
            <Link to="/cobertura">
              <Button variant={isActive('/cobertura') ? 'secondary' : 'ghost'} size="sm" className={`gap-2 ${isActive('/cobertura') ? 'bg-slate-800 text-white hover:bg-slate-700' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}>
                <Map className="w-4 h-4" />
                <span className="hidden sm:inline">Cobertura</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
