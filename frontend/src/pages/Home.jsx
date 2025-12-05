import React from 'react';
import { mockSongs, mockAlbums, mockArtists } from '../mock';
import { usePlayer } from '../context/PlayerContext';
import { Play, Heart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

const Home = () => {
  const { playSong } = usePlayer();

  const handlePlaySong = (song) => {
    playSong(song, mockSongs);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-gradient-to-b from-red-950/20 to-black p-8">
      {/* Hero Section */}
      <div className="mb-12">
        <h1 className="text-5xl font-bold text-white mb-2">Bem-vindo de volta</h1>
        <p className="text-gray-400 text-lg">Suas músicas favoritas estão aqui</p>
      </div>

      {/* Featured Albums */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white">Álbuns em Destaque</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {mockAlbums.map((album) => (
            <Card
              key={album.id}
              className="bg-zinc-900 border-red-900/20 p-4 hover:bg-zinc-800 transition-all duration-300 cursor-pointer group"
            >
              <div className="relative mb-4">
                <img
                  src={album.coverImage}
                  alt={album.title}
                  className="w-full aspect-square object-cover rounded-md"
                />
                <Button
                  onClick={() => {
                    const albumSongs = mockSongs.filter(s => s.albumId === album.id);
                    if (albumSongs.length > 0) {
                      playSong(albumSongs[0], albumSongs);
                    }
                  }}
                  className="absolute bottom-2 right-2 w-12 h-12 rounded-full bg-red-600 hover:bg-red-700 opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg transform translate-y-2 group-hover:translate-y-0"
                >
                  <Play className="w-5 h-5 text-white ml-0.5" />
                </Button>
              </div>
              <h3 className="text-white font-semibold mb-1 truncate">{album.title}</h3>
              <p className="text-gray-400 text-sm truncate">{album.artistName}</p>
              <p className="text-gray-500 text-xs mt-1">{album.releaseYear}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Popular Songs */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-white mb-6">Músicas Populares</h2>
        <div className="space-y-2">
          {mockSongs.map((song, index) => (
            <div
              key={song.id}
              className="flex items-center gap-4 p-3 rounded-lg hover:bg-red-900/20 transition-colors group cursor-pointer"
              onClick={() => handlePlaySong(song)}
            >
              <span className="text-gray-400 text-sm w-6 text-center">{index + 1}</span>
              <img
                src={song.coverImage}
                alt={song.title}
                className="w-14 h-14 rounded object-cover"
              />
              <div className="flex-1 min-w-0">
                <p className="text-white font-medium truncate">{song.title}</p>
                <p className="text-gray-400 text-sm truncate">{song.artistName}</p>
              </div>
              <p className="text-gray-400 text-sm">{song.plays?.toLocaleString()} reproduções</p>
              <Button
                variant="ghost"
                size="icon"
                className="opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                <Heart className="w-5 h-5 text-gray-400 hover:text-red-600" />
              </Button>
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePlaySong(song);
                }}
                className="w-10 h-10 rounded-full bg-red-600 hover:bg-red-700 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Play className="w-4 h-4 ml-0.5" />
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* Artists */}
      <section>
        <h2 className="text-3xl font-bold text-white mb-6">Artistas em Alta</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {mockArtists.map((artist) => (
            <Card
              key={artist.id}
              className="bg-zinc-900 border-red-900/20 p-4 hover:bg-zinc-800 transition-colors cursor-pointer text-center"
            >
              <img
                src={artist.avatar}
                alt={artist.name}
                className="w-32 h-32 rounded-full object-cover mx-auto mb-4"
              />
              <h3 className="text-white font-semibold mb-1 truncate">{artist.name}</h3>
              <p className="text-gray-400 text-sm">Artista</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;