import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { mockAlbums, mockSongs, formatDuration } from '../mock';
import { usePlayer } from '../context/PlayerContext';
import { useAuth } from '../context/AuthContext';
import { Play, Heart, Share2, Download, Plus } from 'lucide-react';
import { Button } from '../components/ui/button';
import { toast } from '../hooks/use-toast';

const AlbumPage = () => {
  const { id } = useParams();
  const { playSong } = usePlayer();
  const { user, isPremium } = useAuth();
  const [isFavorite, setIsFavorite] = useState(false);

  const album = mockAlbums.find(a => a.id === id);
  const albumSongs = mockSongs.filter(s => s.albumId === id);

  if (!album) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-white text-xl">Álbum não encontrado</p>
      </div>
    );
  }

  const handlePlayAlbum = () => {
    if (albumSongs.length > 0) {
      playSong(albumSongs[0], albumSongs);
    }
  };

  const handleDownloadAlbum = () => {
    if (!isPremium) {
      toast({
        title: 'Premium Necessário',
        description: 'Faça upgrade para baixar álbuns completos',
        variant: 'destructive'
      });
      return;
    }
    toast({
      title: 'Download Iniciado',
      description: `Baixando ${album.title}...`
    });
  };

  const handleFavorite = () => {
    if (!user) {
      toast({
        title: 'Login Necessário',
        description: 'Faça login para adicionar aos favoritos',
        variant: 'destructive'
      });
      return;
    }
    setIsFavorite(!isFavorite);
    toast({
      title: isFavorite ? 'Removido dos favoritos' : 'Adicionado aos favoritos',
      description: album.title
    });
  };

  return (
    <div className="min-h-screen bg-white pb-32">
      {/* Album Header */}
      <div className="relative bg-gradient-to-b from-red-900 to-black pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end gap-8">
            <img
              src={album.coverImage}
              alt={album.title}
              className="w-64 h-64 rounded-lg shadow-2xl"
            />
            <div className="text-white pb-4">
              <p className="text-sm uppercase tracking-wider mb-2">Álbum</p>
              <h1 className="text-6xl font-bold mb-4">{album.title}</h1>
              <div className="flex items-center gap-2 mb-4">
                <img
                  src="https://i.pravatar.cc/150"
                  alt={album.artistName}
                  className="w-8 h-8 rounded-full"
                />
                <span className="text-xl">{album.artistName}</span>
                <span className="text-gray-400">•</span>
                <span className="text-gray-400">{album.releaseYear}</span>
                <span className="text-gray-400">•</span>
                <span className="text-gray-400">{albumSongs.length} músicas</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <Button
              onClick={handlePlayAlbum}
              className="w-14 h-14 rounded-full bg-red-600 hover:bg-red-700 text-white shadow-lg"
            >
              <Play className="w-6 h-6 ml-1" fill="white" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={handleFavorite}
              className="w-12 h-12 rounded-full border-gray-300 hover:border-red-600"
            >
              <Heart
                className={`w-5 h-5 ${
                  isFavorite ? 'fill-red-600 text-red-600' : 'text-gray-600'
                }`}
              />
            </Button>
            <Button
              onClick={handleDownloadAlbum}
              className="bg-red-600 hover:bg-red-700 text-white px-8 h-12 text-base font-bold shadow-lg"
            >
              <Download className="w-5 h-5 mr-2" />
              BAIXAR CD COMPLETO
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="w-12 h-12 rounded-full border-gray-300 hover:border-red-600"
            >
              <Share2 className="w-5 h-5 text-gray-600" />
            </Button>
          </div>
        </div>
      </div>

      {/* Songs List */}
      <div className="max-w-7xl mx-auto px-4 mt-8">
        <div className="bg-red-600 text-white px-4 py-3 rounded-t-lg">
          <h2 className="text-xl font-bold">MÚSICAS DO CD</h2>
        </div>
        <div className="bg-white border border-gray-200 rounded-b-lg">
          {albumSongs.map((song, index) => (
            <div
              key={song.id}
              className="flex items-center gap-4 px-4 py-3 hover:bg-red-50 transition-colors border-b border-gray-100 last:border-0 group cursor-pointer"
              onClick={() => playSong(song, albumSongs)}
            >
              <span className="text-gray-600 w-8 text-center font-medium">{String(index + 1).padStart(2, '0')}.</span>
              <div className="flex-1 min-w-0">
                <p className="text-black font-medium truncate">{song.title}</p>
              </div>
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="icon"
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!user) {
                      toast({
                        title: 'Login Necessário',
                        description: 'Faça login para adicionar à playlist'
                      });
                    }
                  }}
                >
                  <Plus className="w-5 h-5 text-gray-600" />
                </Button>
                <span className="text-gray-600 text-sm w-12 text-right">
                  {formatDuration(song.duration)}
                </span>
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!isPremium) {
                      toast({
                        title: 'Premium Necessário',
                        description: 'Faça upgrade para baixar músicas'
                      });
                    } else {
                      toast({
                        title: 'Download Iniciado',
                        description: song.title
                      });
                    }
                  }}
                  variant="outline"
                  size="sm"
                  className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  ↓ BAIXAR
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AlbumPage;