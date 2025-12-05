import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { mockAlbums } from '../../mock';
import { useAuth } from '../../context/AuthContext';
import { Play, Edit, Trash2, Plus, Disc } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import ArtistSidebar from '../../components/Artist/ArtistSidebar';
import { toast } from '../../hooks/use-toast';

const MyAlbums = () => {
  const { user } = useAuth();
  const [userAlbums, setUserAlbums] = useState([]);
  
  useEffect(() => {
    // Carregar álbuns do localStorage
    const savedAlbums = JSON.parse(localStorage.getItem('userAlbums') || '[]');
    // Combinar com álbuns mockados
    const allAlbums = [...mockAlbums.filter(a => a.artistId === 'a1'), ...savedAlbums];
    setUserAlbums(allAlbums);
  }, []);
  
  const myAlbums = userAlbums;

  const handleDelete = (albumId) => {
    toast({
      title: 'Álbum Removido',
      description: 'O álbum foi removido com sucesso'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <ArtistSidebar />
      
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Meus Álbuns</h1>
              <p className="text-gray-600">{myAlbums.length} álbuns publicados</p>
            </div>
            <Link to="/artist/upload">
              <Button className="bg-red-600 hover:bg-red-700 text-white">
                <Plus className="w-5 h-5 mr-2" />
                Novo Álbum
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {myAlbums.map((album) => (
              <Card key={album.id} className="bg-white shadow-sm hover:shadow-md transition-shadow">
                <div className="p-4">
                  <div className="relative mb-4 group">
                    <img
                      src={album.coverImage}
                      alt={album.title}
                      className="w-full aspect-square object-cover rounded-lg"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 rounded-lg flex items-center justify-center">
                      <Link to={`/album/${album.id}`}>
                        <Button
                          className="w-14 h-14 rounded-full bg-red-600 hover:bg-red-700 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Play className="w-6 h-6 ml-1" fill="white" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-gray-900 truncate">{album.title}</h3>
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>{album.songCount} músicas</span>
                      <span>{album.releaseYear}</span>
                    </div>
                    
                    <div className="flex gap-2 pt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 border-gray-300 text-gray-700"
                      >
                        <Edit className="w-4 h-4 mr-1" />
                        Editar
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(album.id)}
                        className="border-red-300 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {myAlbums.length === 0 && (
            <Card className="bg-white shadow-sm">
              <div className="p-12 text-center">
                <Disc className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Nenhum álbum ainda</h3>
                <p className="text-gray-600 mb-6">Comece a compartilhar sua música com o mundo</p>
                <Link to="/artist/upload">
                  <Button className="bg-red-600 hover:bg-red-700 text-white">
                    <Plus className="w-5 h-5 mr-2" />
                    Fazer Primeiro Upload
                  </Button>
                </Link>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyAlbums;