import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { mockSongs, mockAlbums, mockArtists } from '../mock';
import { usePlayer } from '../context/PlayerContext';
import { Play, Disc, TrendingUp, ChevronLeft, ChevronRight, User } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import HeroSlider from '../components/HeroSlider';

const Home = () => {
  const { playSong } = usePlayer();
  const lancamentosRef = useRef(null);
  const topCdsRef = useRef(null);

  const scrollSection = (ref, direction) => {
    if (ref.current) {
      const scrollAmount = direction === 'left' ? -800 : 800;
      ref.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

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
            <div className="flex items-center gap-2">
              <div className="w-1 h-8 bg-red-600 rounded"></div>
              <h2 className="text-3xl font-bold text-white">TOP CDS</h2>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <button className="text-white hover:text-red-600 transition-colors font-medium border-b-2 border-red-600 pb-1">
                DIA
              </button>
              <span className="text-gray-600">/</span>
              <button className="text-gray-400 hover:text-red-600 transition-colors font-medium">
                SEMANA
              </button>
              <span className="text-gray-600">/</span>
              <button className="text-gray-400 hover:text-red-600 transition-colors font-medium">
                MÊS
              </button>
              <span className="text-gray-600">/</span>
              <button className="text-gray-400 hover:text-red-600 transition-colors font-medium">
                GERAL
              </button>
            </div>
            <Link to="/top-cds" className="text-red-600 hover:text-red-500 font-medium">
              VER TODOS
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {mockAlbums.map((album, index) => (
              <Link
                key={album.id}
                to={`/album/${album.id}`}
                className="relative group cursor-pointer"
              >
                <div className="relative mb-3 overflow-hidden rounded-lg">
                  <div className="absolute top-2 left-2 z-10 bg-red-600 text-white font-bold text-lg w-10 h-10 flex items-center justify-center rounded">
                    {index + 1}
                  </div>
                  <img
                    src={album.coverImage}
                    alt={album.title}
                    className="w-full aspect-square object-cover transform group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all duration-300">
                      <Play className="w-6 h-6 text-white ml-1" fill="white" />
                    </div>
                  </div>
                </div>
                <h3 className="text-white font-semibold text-sm mb-1 truncate group-hover:text-red-600 transition-colors">
                  {album.title}
                </h3>
                <p className="text-gray-400 text-xs truncate">{album.artistName}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-red-600 text-xs font-bold">
                    {album.plays ? `${(album.plays / 1000000).toFixed(1)}M` : '0'} TOTAL
                  </span>
                  <span className="text-gray-500 text-xs">
                    {album.monthlyPlays ? `${(album.monthlyPlays / 1000).toFixed(1)}K` : '0'}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;