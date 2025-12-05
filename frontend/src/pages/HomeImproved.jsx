import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { mockSongs, mockAlbums, mockArtists } from '../mock';
import { usePlayer } from '../context/PlayerContext';
import { Play, Disc, TrendingUp, ChevronLeft, ChevronRight, User, BadgeCheck } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import HeroSlider from '../components/HeroSlider';

const HomeImproved = () => {
  const { playSong } = usePlayer();
  const lancamentosRef = useRef(null);
  const topCdsRef = useRef(null);
  const [topCdsFilter, setTopCdsFilter] = useState('dia');
  const [allAlbums, setAllAlbums] = useState([]);
  
  useEffect(() => {
    // Carregar álbuns do localStorage e combinar com mockados
    const savedAlbums = JSON.parse(localStorage.getItem('userAlbums') || '[]');
    // Ordenar por mais recentes primeiro
    const combined = [...savedAlbums.reverse(), ...mockAlbums];
    setAllAlbums(combined);
  }, []);

  const scrollSection = (ref, direction) => {
    if (ref.current) {
      const scrollAmount = direction === 'left' ? -800 : 800;
      ref.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Simular dados filtrados por período
  const getFilteredTopCds = () => {
    // Em produção, isso viria do backend com dados reais
    // Por enquanto, vamos reorganizar os álbuns simulando diferentes rankings
    const albums = [...mockAlbums];
    
    if (topCdsFilter === 'semana') {
      return albums.sort(() => Math.random() - 0.5);
    } else if (topCdsFilter === 'mes') {
      return albums.reverse();
    } else if (topCdsFilter === 'geral') {
      return albums.sort((a, b) => (b.plays || 0) - (a.plays || 0));
    }
    return albums; // dia
  };

  const filteredTopCds = getFilteredTopCds();

  return (
    <div className="flex-1 overflow-y-auto bg-white">
      {/* Hero Slider */}
      <HeroSlider />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Lançamentos Recentes */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Disc className="w-8 h-8 text-red-600" />
              <h2 className="text-3xl font-bold text-black">Lançamentos Recentes</h2>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/releases" className="text-red-600 hover:text-red-500 font-bold text-sm">
                VER TODOS
              </Link>
              <div className="flex gap-2">
                <Button
                  onClick={() => scrollSection(lancamentosRef, 'left')}
                  size="icon"
                  variant="outline"
                  className="w-8 h-8 border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button
                  onClick={() => scrollSection(lancamentosRef, 'right')}
                  size="icon"
                  variant="outline"
                  className="w-8 h-8 border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
          <div
            ref={lancamentosRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {mockAlbums.map((album) => (
              <Link
                key={album.id}
                to={`/album/${album.id}`}
                className="group cursor-pointer flex-shrink-0"
                style={{ width: '180px' }}
              >
                <div className="relative mb-3 overflow-hidden rounded-lg shadow-lg">
                  <img
                    src={album.coverImage}
                    alt={album.title}
                    className="w-full aspect-square object-cover transform group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all duration-300">
                      <Play className="w-5 h-5 text-white ml-1" fill="white" />
                    </div>
                  </div>
                </div>
                <h3 className="text-black font-semibold text-sm mb-1 truncate group-hover:text-red-600 transition-colors">
                  {album.title}
                </h3>
                <p className="text-gray-600 text-xs truncate">{album.artistName}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* TOP CDS */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-red-600" />
              <h2 className="text-3xl font-bold text-black">TOP CDS</h2>
              <div className="flex items-center gap-2 text-sm ml-4">
                <button
                  onClick={() => setTopCdsFilter('dia')}
                  className={`font-bold pb-1 transition-colors ${
                    topCdsFilter === 'dia' ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-600 hover:text-red-600'
                  }`}
                >
                  DIA
                </button>
                <span className="text-gray-400">/</span>
                <button
                  onClick={() => setTopCdsFilter('semana')}
                  className={`font-medium transition-colors ${
                    topCdsFilter === 'semana' ? 'text-red-600 border-b-2 border-red-600 pb-1' : 'text-gray-600 hover:text-red-600'
                  }`}
                >
                  SEMANA
                </button>
                <span className="text-gray-400">/</span>
                <button
                  onClick={() => setTopCdsFilter('mes')}
                  className={`font-medium transition-colors ${
                    topCdsFilter === 'mes' ? 'text-red-600 border-b-2 border-red-600 pb-1' : 'text-gray-600 hover:text-red-600'
                  }`}
                >
                  MÊS
                </button>
                <span className="text-gray-400">/</span>
                <button
                  onClick={() => setTopCdsFilter('geral')}
                  className={`font-medium transition-colors ${
                    topCdsFilter === 'geral' ? 'text-red-600 border-b-2 border-red-600 pb-1' : 'text-gray-600 hover:text-red-600'
                  }`}
                >
                  GERAL
                </button>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/top-cds" className="text-red-600 hover:text-red-500 font-bold text-sm">
                VER TODOS
              </Link>
              <div className="flex gap-2">
                <Button
                  onClick={() => scrollSection(topCdsRef, 'left')}
                  size="icon"
                  variant="outline"
                  className="w-8 h-8 border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button
                  onClick={() => scrollSection(topCdsRef, 'right')}
                  size="icon"
                  variant="outline"
                  className="w-8 h-8 border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
          <div
            ref={topCdsRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {filteredTopCds.map((album, index) => (
              <Link
                key={`${album.id}-${topCdsFilter}`}
                to={`/album/${album.id}`}
                className="relative group cursor-pointer flex-shrink-0"
                style={{ width: '180px' }}
              >
                <div className="relative mb-3 overflow-hidden rounded-lg shadow-lg">
                  <div className="absolute top-2 left-2 z-10 bg-red-600 text-white font-bold text-lg w-10 h-10 flex items-center justify-center rounded shadow-lg">
                    {index + 1}
                  </div>
                  <img
                    src={album.coverImage}
                    alt={album.title}
                    className="w-full aspect-square object-cover transform group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all duration-300">
                      <Play className="w-5 h-5 text-white ml-1" fill="white" />
                    </div>
                  </div>
                </div>
                <h3 className="text-black font-semibold text-sm mb-1 truncate group-hover:text-red-600 transition-colors">
                  {album.title}
                </h3>
                <p className="text-gray-600 text-xs truncate">{album.artistName}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Perfis em Destaque */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <User className="w-8 h-8 text-red-600" />
              <h2 className="text-3xl font-bold text-black">Perfis em Destaque</h2>
            </div>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-6">
            {mockArtists.map((artist) => (
              <Link
                key={artist.id}
                to={`/artist/${artist.id}/profile-public`}
                className="group cursor-pointer text-center"
              >
                <div className="relative mb-3 inline-block">
                  <img
                    src={artist.avatar}
                    alt={artist.name}
                    className="w-28 h-28 rounded-full object-cover transform group-hover:scale-110 transition-transform duration-300 shadow-lg"
                  />
                  <div className="absolute bottom-0 right-0 bg-blue-500 rounded-full p-1.5 border-2 border-white">
                    <BadgeCheck className="w-4 h-4 text-white" fill="currentColor" />
                  </div>
                </div>
                <h3 className="text-black font-semibold text-sm mb-1 truncate group-hover:text-red-600 transition-colors">
                  {artist.name}
                </h3>
                <p className="text-gray-600 text-xs">
                  {artist.monthlyListeners?.toLocaleString()} ouvintes
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomeImproved;