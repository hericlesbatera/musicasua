import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Music, Search, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';

const Header = () => {
  const { user, logout, isArtist } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${searchQuery}`);
    }
  };

  return (
    <header className="bg-red-600 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Music className="w-8 h-8 text-white" />
            <span className="text-2xl font-bold text-white">RedMusic</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-white hover:text-gray-200 font-medium transition-colors">
              Lançamentos
            </Link>
            <Link to="/artists" className="text-white hover:text-gray-200 font-medium transition-colors">
              Artistas
            </Link>
            <Link to="/albums" className="text-white hover:text-gray-200 font-medium transition-colors">
              Músicas
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger className="text-white hover:text-gray-200 font-medium transition-colors">
                Gêneros ▼
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-white max-h-96 overflow-y-auto">
                <DropdownMenuItem>Forró</DropdownMenuItem>
                <DropdownMenuItem>Arrocha</DropdownMenuItem>
                <DropdownMenuItem>Piseiro</DropdownMenuItem>
                <DropdownMenuItem>Arrochadeira</DropdownMenuItem>
                <DropdownMenuItem>Pagode</DropdownMenuItem>
                <DropdownMenuItem>Sertanejo</DropdownMenuItem>
                <DropdownMenuItem>Brega Funk</DropdownMenuItem>
                <DropdownMenuItem>Variados</DropdownMenuItem>
                <DropdownMenuItem>Samba</DropdownMenuItem>
                <DropdownMenuItem>Funk</DropdownMenuItem>
                <DropdownMenuItem>Axé</DropdownMenuItem>
                <DropdownMenuItem>Reggae</DropdownMenuItem>
                <DropdownMenuItem>Brega</DropdownMenuItem>
                <DropdownMenuItem>Gospel</DropdownMenuItem>
                <DropdownMenuItem>Rap/Hip-Hop</DropdownMenuItem>
                <DropdownMenuItem>Pop</DropdownMenuItem>
                <DropdownMenuItem>MPB</DropdownMenuItem>
                <DropdownMenuItem>Rock</DropdownMenuItem>
                <DropdownMenuItem>Eletrônica</DropdownMenuItem>
                <DropdownMenuItem>Podcast</DropdownMenuItem>
                <DropdownMenuItem>Trap</DropdownMenuItem>
                <DropdownMenuItem>Frevo</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden lg:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Busque por artistas, álbuns, músicas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white/20 border-white/30 text-white placeholder:text-white/70"
              />
            </div>
          </form>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center space-x-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors">
                    <img
                      src={user.avatar || 'https://i.pravatar.cc/150'}
                      alt={user.name}
                      className="w-8 h-8 rounded-full"
                    />
                    <span className="text-white font-medium hidden md:block">{user.name}</span>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-white w-56">
                  {isArtist ? (
                    <>
                      <div className="px-2 py-2 text-xs font-semibold text-gray-500 uppercase">
                        Adicionar
                      </div>
                      <DropdownMenuItem onClick={() => navigate('/artist/upload')} className="cursor-pointer">
                        Novo Upload
                      </DropdownMenuItem>
                      
                      <div className="px-2 py-2 text-xs font-semibold text-gray-500 uppercase mt-2">
                        Editar Perfil
                      </div>
                      <DropdownMenuItem onClick={() => navigate('/artist/albums')} className="cursor-pointer">
                        Meus Álbuns
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => navigate('/artist/a1/profile-public')} className="cursor-pointer">
                        Meu Perfil
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => navigate('/artist/settings')} className="cursor-pointer">
                        Configurações
                      </DropdownMenuItem>
                      
                      <div className="px-2 py-2 text-xs font-semibold text-gray-500 uppercase mt-2">
                        Dashboard
                      </div>
                      <DropdownMenuItem onClick={() => navigate('/artist/dashboard')} className="cursor-pointer">
                        Estatísticas
                      </DropdownMenuItem>
                      
                      <div className="border-t border-gray-200 my-2"></div>
                      <DropdownMenuItem onClick={logout} className="text-red-600 cursor-pointer">
                        Sair
                      </DropdownMenuItem>
                    </>
                  ) : (
                    <>
                      <DropdownMenuItem onClick={() => navigate('/favorites')} className="cursor-pointer">
                        Favoritos
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => navigate('/playlists')} className="cursor-pointer">
                        Playlists
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => navigate('/premium')} className="cursor-pointer">
                        Assinar Premium
                      </DropdownMenuItem>
                      <div className="border-t border-gray-200 my-2"></div>
                      <DropdownMenuItem onClick={logout} className="text-red-600 cursor-pointer">
                        Sair
                      </DropdownMenuItem>
                    </>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center space-x-2">
                <Button
                  onClick={() => navigate('/login')}
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-red-600"
                >
                  Entrar
                </Button>
                <Button
                  onClick={() => navigate('/login')}
                  className="bg-white text-red-600 hover:bg-gray-100"
                >
                  Cadastrar
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;