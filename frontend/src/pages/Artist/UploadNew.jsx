import React, { useState } from 'react';
import { Upload, Music2, Users, BarChart3, Settings, LogOut, Image as ImageIcon, CheckCircle } from 'lucide-react';
import { Progress } from '../../components/ui/progress';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Card } from '../../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { useAuth } from '../../context/AuthContext';
import { toast } from '../../hooks/use-toast';
import { Link, useNavigate } from 'react-router-dom';

const UploadNew = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    genre: '',
    coverImage: null,
    albumFile: null
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e, fileType) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, [fileType]: file }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.albumFile || !formData.genre) {
      toast({
        title: 'Campos obrigatórios',
        description: 'Por favor, preencha título, gênero e arquivo do álbum',
        variant: 'destructive'
      });
      return;
    }
    
    setUploading(true);
    setUploadProgress(0);
    setUploadSuccess(false);
    
    // Simular upload com progresso
    const simulateUpload = () => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += 5;
        setUploadProgress(progress);
        
        if (progress >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            // Salvar álbum no localStorage
            const newAlbum = {
              id: `alb_${Date.now()}`,
              title: formData.title,
              artistId: 'a1',
              artistName: user?.name || 'Artista',
              coverImage: formData.coverImage 
                ? URL.createObjectURL(formData.coverImage)
                : 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=300',
              releaseYear: new Date().getFullYear(),
              songCount: 0,
              genre: formData.genre,
              description: formData.description
            };
            
            // Obter álbuns existentes
            const existingAlbums = JSON.parse(localStorage.getItem('userAlbums') || '[]');
            existingAlbums.push(newAlbum);
            localStorage.setItem('userAlbums', JSON.stringify(existingAlbums));
            
            setUploading(false);
            setUploadSuccess(true);
            toast({
              title: 'Álbum publicado!',
              description: 'Seu álbum foi enviado com sucesso e já está disponível na plataforma'
            });
            
            // Reset após 3 segundos e redirecionar
            setTimeout(() => {
              setFormData({
                title: '',
                description: '',
                genre: '',
                coverImage: null,
                albumFile: null
              });
              setUploadSuccess(false);
              setUploadProgress(0);
              
              // Resetar inputs de arquivo
              const fileInputs = document.querySelectorAll('input[type=\"file\"]');
              fileInputs.forEach(input => input.value = '');
              
              // Redirecionar para Meus Álbuns
              navigate('/artist/albums');
            }, 3000);
          }, 500);
        }
      }, 100);
    };
    
    simulateUpload();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        {/* User Info */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <img
              src={user?.avatar || 'https://i.pravatar.cc/150'}
              alt={user?.name}
              className="w-12 h-12 rounded-full"
            />
            <div>
              <p className="font-semibold text-gray-900">{user?.name}</p>
              <p className="text-xs text-gray-500">Artista</p>
            </div>
          </div>
          <Link to="/premium">
            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm">
              premium
            </Button>
          </Link>
        </div>

        {/* Menu */}
        <nav className="flex-1 py-4">
          <div className="px-4 mb-4">
            <p className="text-xs font-semibold text-gray-500 uppercase mb-2">ADICIONAR</p>
            <Link
              to="/artist/upload"
              className="flex items-center gap-3 px-3 py-2 text-gray-900 bg-gray-100 rounded-lg"
            >
              <Upload className="w-5 h-5" />
              <span className="font-medium">Novo Upload</span>
            </Link>
          </div>

          <div className="px-4 mb-4">
            <p className="text-xs font-semibold text-gray-500 uppercase mb-2">EDITAR PERFIL</p>
            <Link
              to="/artist/songs"
              className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg mb-1"
            >
              <Music2 className="w-5 h-5" />
              <span>Uploads</span>
            </Link>
            <Link
              to="/artist/playlists"
              className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg mb-1"
            >
              <Music2 className="w-5 h-5" />
              <span>Minhas Playlists</span>
            </Link>
            <Link
              to="/artist/profile"
              className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg"
            >
              <Users className="w-5 h-5" />
              <span>Meu Perfil</span>
            </Link>
          </div>

          <div className="px-4 mb-4">
            <p className="text-xs font-semibold text-gray-500 uppercase mb-2">DASHBOARD</p>
            <Link
              to="/artist/dashboard"
              className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg mb-1"
            >
              <BarChart3 className="w-5 h-5" />
              <span>Estatísticas</span>
            </Link>
            <Link
              to="/artist/settings"
              className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg"
            >
              <Settings className="w-5 h-5" />
              <span>Configurações</span>
            </Link>
          </div>
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={logout}
            className="flex items-center gap-3 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg w-full"
          >
            <LogOut className="w-5 h-5" />
            <span>Sair</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Upload de Músicas</h1>
            <p className="text-gray-600">Envie seu álbum completo em um arquivo ZIP contendo as músicas em MP3</p>
          </div>

          <Card className="bg-white shadow-sm">
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Novo Álbum</h2>
                <p className="text-sm text-gray-600 mb-6">
                  Preencha as informações do álbum e envie um arquivo ZIP com as músicas
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="title" className="text-gray-700">Título do Álbum *</Label>
                  <Input
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Ex: Meu Primeiro Álbum"
                    className="mt-1"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="description" className="text-gray-700">Descrição</Label>
                  <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Descreva seu álbum..."
                    rows={4}
                    className="mt-1 resize-none"
                  />
                </div>

                <div>
                  <Label htmlFor="genre" className="text-gray-700">Gênero Musical *</Label>
                  <Select
                    value={formData.genre}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, genre: value }))}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Selecione o gênero" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="forro">Forró</SelectItem>
                      <SelectItem value="arrocha">Arrocha</SelectItem>
                      <SelectItem value="piseiro">Piseiro</SelectItem>
                      <SelectItem value="arrochadeira">Arrochadeira</SelectItem>
                      <SelectItem value="pagode">Pagode</SelectItem>
                      <SelectItem value="sertanejo">Sertanejo</SelectItem>
                      <SelectItem value="brega-funk">Brega Funk</SelectItem>
                      <SelectItem value="variados">Variados</SelectItem>
                      <SelectItem value="samba">Samba</SelectItem>
                      <SelectItem value="funk">Funk</SelectItem>
                      <SelectItem value="axe">Axé</SelectItem>
                      <SelectItem value="reggae">Reggae</SelectItem>
                      <SelectItem value="brega">Brega</SelectItem>
                      <SelectItem value="gospel">Gospel</SelectItem>
                      <SelectItem value="rap-hiphop">Rap/Hip-Hop</SelectItem>
                      <SelectItem value="pop">Pop</SelectItem>
                      <SelectItem value="mpb">MPB</SelectItem>
                      <SelectItem value="rock">Rock</SelectItem>
                      <SelectItem value="eletronica">Eletrônica</SelectItem>
                      <SelectItem value="podcast">Podcast</SelectItem>
                      <SelectItem value="trap">Trap</SelectItem>
                      <SelectItem value="frevo">Frevo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="coverImage" className="text-gray-700">Capa do Álbum</Label>
                  <div className="mt-1">
                    <label
                      htmlFor="coverImage"
                      className="flex items-center justify-center w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-red-500 transition-colors"
                    >
                      <div className="text-center">
                        <ImageIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">
                          {formData.coverImage ? formData.coverImage.name : 'Escolher arquivo'}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">Formatos aceitos: JPG, PNG, GIF</p>
                      </div>
                      <input
                        id="coverImage"
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange(e, 'coverImage')}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <Label htmlFor="albumFile" className="text-gray-700">Arquivo ZIP com Músicas *</Label>
                  <div className="mt-1">
                    <label
                      htmlFor="albumFile"
                      className="flex items-center justify-center w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-red-500 transition-colors"
                    >
                      <div className="text-center">
                        <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">
                          {formData.albumFile ? formData.albumFile.name : 'Escolher arquivo'}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Envie um arquivo ZIP contendo todas as músicas em formato MP3
                        </p>
                      </div>
                      <input
                        id="albumFile"
                        type="file"
                        accept=".zip,.rar"
                        onChange={(e) => handleFileChange(e, 'albumFile')}
                        className="hidden"
                        required
                      />
                    </label>
                  </div>
                </div>
              </div>

              {uploading && (
                <div className="space-y-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-700 font-medium">Enviando álbum...</span>
                    <span className="text-gray-900 font-bold">{uploadProgress}%</span>
                  </div>
                  <Progress value={uploadProgress} className="h-2" />
                  <p className="text-xs text-gray-600">Por favor, não feche esta página</p>
                </div>
              )}

              {uploadSuccess && (
                <div className="p-4 bg-green-50 rounded-lg border border-green-200 flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  <div>
                    <p className="text-green-900 font-semibold">Álbum publicado com sucesso!</p>
                    <p className="text-green-700 text-sm">Seu álbum já está disponível na plataforma</p>
                  </div>
                </div>
              )}

              <Button
                type="submit"
                disabled={uploading || uploadSuccess}
                className="w-full bg-red-600 hover:bg-red-700 text-white h-12 text-base font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Upload className="w-5 h-5 mr-2" />
                {uploading ? 'Enviando...' : uploadSuccess ? 'Enviado!' : 'Fazer Upload'}
              </Button>
            </form>
          </Card>

          {/* Instructions */}
          <Card className="bg-blue-50 border-blue-200 mt-6">
            <div className="p-6">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-sm font-bold">!</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Como preparar seu arquivo ZIP</h3>
                  <ol className="text-sm text-gray-700 space-y-1 list-decimal list-inside">
                    <li>Crie uma pasta com todas as suas músicas em formato MP3</li>
                    <li>Nomeie os arquivos de forma organizada (ex: 01-Nome da Música.mp3)</li>
                    <li>Compacte a pasta em um arquivo ZIP</li>
                    <li>Faça o upload do arquivo ZIP nesta página</li>
                  </ol>
                  <p className="text-xs text-gray-600 mt-3">
                    💡 Dica: Você poderá adicionar cifras para cada música após o upload
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default UploadNew;