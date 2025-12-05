import React, { useState } from 'react';
import { mockSongs, mockAlbums, mockArtists } from '../mock';
import { usePlayer } from '../context/PlayerContext';
import { Search as SearchIcon, Play } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Card } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Button } from '../components/ui/button';

const Search = () => {
  const [query, setQuery] = useState('');
  const { playSong } = usePlayer();

  const filteredSongs = mockSongs.filter(
    (song) =>
      song.title.toLowerCase().includes(query.toLowerCase()) ||
      song.artistName.toLowerCase().includes(query.toLowerCase())
  );

  const filteredAlbums = mockAlbums.filter(
    (album) =>
      album.title.toLowerCase().includes(query.toLowerCase()) ||
      album.artistName.toLowerCase().includes(query.toLowerCase())
  );

  const filteredArtists = mockArtists.filter((artist) =>
    artist.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex-1 overflow-y-auto bg-gradient-to-b from-red-950/20 to-black p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">Buscar</h1>

        <div className="relative mb-8">
          <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            type="text"
            placeholder="O que você quer ouvir?"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-12 h-14 bg-zinc-900 border-red-900/30 text-white text-lg"
          />
        </div>

        {query ? (
          <Tabs defaultValue="songs" className="w-full">
            <TabsList className="bg-zinc-900 border-red-900/30">
              <TabsTrigger value="songs" className="data-[state=active]:bg-red-600">
                Músicas ({filteredSongs.length})
              </TabsTrigger>
              <TabsTrigger value="albums" className="data-[state=active]:bg-red-600">
                Álbuns ({filteredAlbums.length})
              </TabsTrigger>
              <TabsTrigger value="artists" className="data-[state=active]:bg-red-600">
                Artistas ({filteredArtists.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="songs" className="mt-6">
              <div className="space-y-2">
                {filteredSongs.map((song) => (
                  <div
                    key={song.id}
                    className="flex items-center gap-4 p-3 rounded-lg hover:bg-red-900/20 transition-colors group cursor-pointer"
                    onClick={() => playSong(song, filteredSongs)}
                  >
                    <img
                      src={song.coverImage}
                      alt={song.title}
                      className="w-14 h-14 rounded object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-medium truncate">{song.title}</p>
                      <p className="text-gray-400 text-sm truncate">{song.artistName}</p>
                    </div>
                    <Button
                      className="w-10 h-10 rounded-full bg-red-600 hover:bg-red-700 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Play className="w-4 h-4 ml-0.5" />
                    </Button>
                  </div>
                ))}
                {filteredSongs.length === 0 && (
                  <p className="text-gray-400 text-center py-8">Nenhuma música encontrada</p>
                )}
              </div>
            </TabsContent>

            <TabsContent value="albums" className="mt-6">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredAlbums.map((album) => (
                  <Card
                    key={album.id}
                    className="bg-zinc-900 border-red-900/20 p-4 hover:bg-zinc-800 transition-colors cursor-pointer group"
                  >
                    <div className="relative mb-4">
                      <img
                        src={album.coverImage}
                        alt={album.title}
                        className="w-full aspect-square object-cover rounded-md"
                      />
                      <Button
                        className="absolute bottom-2 right-2 w-12 h-12 rounded-full bg-red-600 hover:bg-red-700 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Play className="w-5 h-5 ml-0.5" />
                      </Button>
                    </div>
                    <h3 className="text-white font-semibold mb-1 truncate">{album.title}</h3>
                    <p className="text-gray-400 text-sm truncate">{album.artistName}</p>
                  </Card>
                ))}
                {filteredAlbums.length === 0 && (
                  <p className="text-gray-400 text-center py-8 col-span-full">
                    Nenhum álbum encontrado
                  </p>
                )}
              </div>
            </TabsContent>

            <TabsContent value="artists" className="mt-6">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
                {filteredArtists.map((artist) => (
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
                {filteredArtists.length === 0 && (
                  <p className="text-gray-400 text-center py-8 col-span-full">
                    Nenhum artista encontrado
                  </p>
                )}
              </div>
            </TabsContent>
          </Tabs>
        ) : (
          <div className="text-center py-20">
            <SearchIcon className="w-20 h-20 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">Busque por músicas, artistas ou álbuns</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;