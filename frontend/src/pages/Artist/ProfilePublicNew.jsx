import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockArtists, mockSongs, mockAlbums } from '../../mock';
import { usePlayer } from '../../context/PlayerContext';
import { useAuth } from '../../context/AuthContext';
import { Play, Heart, Users, Music } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { toast } from '../../hooks/use-toast';

const ProfilePublicNew = () => {
  const { id } = useParams();
  const { playSong } = usePlayer();
  const { user } = useAuth();
  const [isFollowing, setIsFollowing] = useState(false);
  const [activeTab, setActiveTab] = useState('albums');

  const artist = mockArtists.find(a => a.id === id);
  const artistSongs = mockSongs.filter(s => s.artistId === id);
  const artistAlbums = mockAlbums.filter(a => a.artistId === id);

  if (!artist) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-black text-xl">Artista não encontrado</p>
      </div>
    );
  }

  const handleFollow = () => {
    if (!user) {
      toast({
        title: 'Login Necessário',
        description: 'Faça login para seguir artistas',
        variant: 'destructive'
      });
      return;
    }
    setIsFollowing(!isFollowing);
    toast({
      title: isFollowing ? 'Deixou de seguir' : 'Seguindo',
      description: artist.name
    });
  };

  return (
    <div className="min-h-screen bg-white pb-32">
      {/* Artist Header with Cover */}
      <div className="relative">
        <div
          className="h-96 bg-cover bg-center"
          style={{
            backgroundImage: `url(${artist.coverImage})`,
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black"></div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4 pb-6">
            <div className="flex items-end gap-6">
              <div className="relative">
                <img
                  src={artist.avatar}
                  alt={artist.name}
                  className="w-40 h-40 rounded-full border-4 border-white shadow-2xl"
                />
                {/* Selo de Verificação */}
                <div className="absolute bottom-2 right-2">
                  <img
                    src="https://customer-assets.emergentagent.com/job_soundvault-15/artifacts/5qr33rvm_ChatGPT%20Image%205%20de%20dez.%20de%202025%2C%2016_32_44.png"
                    alt="Verificado"
                    className="w-10 h-10"
                  />
                </div>
              </div>
              <div className="flex-1 pb-2">
                <h1 className="text-5xl font-bold text-white mb-2">{artist.name}</h1>
                <p className="text-white/90 text-lg mb-3">{artist.bio}</p>
                <div className="flex items-center gap-6 text-white/80 text-sm">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>{artist.followers?.toLocaleString()} seguidores</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Music className="w-4 h-4" />
                    <span>{artist.monthlyListeners?.toLocaleString()} ouvintes mensais</span>
                  </div>
                </div>
              </div>
              <div className="pb-2">
                <Button
                  onClick={handleFollow}
                  className={`px-8 h-12 rounded-full font-semibold ${
                    isFollowing
                      ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      : 'bg-red-600 text-white hover:bg-red-700'
                  }`}
                >
                  {isFollowing ? '+ SEGUIR' : '+ SEGUIR'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab('albums')}
              className={`py-4 px-2 font-semibold border-b-2 transition-colors ${
                activeTab === 'albums'
                  ? 'border-red-600 text-red-600'
                  : 'border-transparent text-gray-600 hover:text-black'
              }`}
            >
              ÁLBUNS
            </button>
            <button
              onClick={() => setActiveTab('playlist')}
              className={`py-4 px-2 font-semibold border-b-2 transition-colors ${
                activeTab === 'playlist'
                  ? 'border-red-600 text-red-600'
                  : 'border-transparent text-gray-600 hover:text-black'
              }`}
            >
              PLAYLIST
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Álbuns Section */}
        {activeTab === 'albums' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-black">ÁLBUNS</h2>
              <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700">
                <option>MAIS RECENTES</option>
                <option>MAIS ANTIGOS</option>
                <option>A-Z</option>
              </select>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {artistAlbums.map((album) => (
                <Link
                  key={album.id}
                  to={`/album/${album.id}`}
                  className="group cursor-pointer"
                >
                  <div className="relative mb-3 overflow-hidden rounded-lg shadow-lg">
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
                  <h3 className="text-black font-semibold mb-1 truncate group-hover:text-red-600 transition-colors">
                    {album.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {album.songCount} músicas • {album.releaseYear}
                  </p>
                </Link>
              ))}
            </div>

            {artistAlbums.length === 0 && (
              <div className="text-center py-20">
                <Music className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">Nenhum álbum publicado ainda</p>
              </div>
            )}
          </div>
        )}

        {/* Playlist Section */}
        {activeTab === 'playlist' && (
          <div className="text-center py-20">
            <Music className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">Nenhuma playlist ainda</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePublicNew;