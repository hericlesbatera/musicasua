import React, { useState, useEffect } from 'react';
import { mockArtists } from '../../mock';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Card } from '../../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Camera, Save } from 'lucide-react';
import { toast } from '../../hooks/use-toast';
import ArtistSidebar from '../../components/Artist/ArtistSidebar';

const SettingsNew = () => {
  const { user } = useAuth();
  const [artist, setArtist] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  
  useEffect(() => {
    // Buscar dados do perfil do localStorage ou usar dados mockados
    const savedProfile = localStorage.getItem('artistProfile');
    if (savedProfile) {
      setArtist(JSON.parse(savedProfile));
    } else {
      // Usar dados mockados como padrão
      const defaultArtist = mockArtists.find(a => a.id === 'a1') || mockArtists[0];
      setArtist({
        ...defaultArtist,
        name: user?.name || defaultArtist.name,
        avatar: user?.avatar || defaultArtist.avatar
      });
    }
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setArtist(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    // Salvar perfil no localStorage
    localStorage.setItem('artistProfile', JSON.stringify(artist));
    
    // Atualizar nome do usuário no auth
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    currentUser.name = artist.name;
    currentUser.avatar = artist.avatar;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    toast({
      title: 'Perfil atualizado!',
      description: 'Suas informações foram salvas com sucesso'
    });
    setIsEditing(false);
    
    // Recarregar a página para atualizar o nome no header
    window.location.reload();
  };
  
  if (!artist) {
    return (
      <div className="min-h-screen bg-gray-50 flex">
        <ArtistSidebar />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  const handleImageUpload = (type) => {
    toast({
      title: 'Imagem atualizada',
      description: `Sua ${type === 'avatar' ? 'foto de perfil' : 'capa'} foi atualizada`
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <ArtistSidebar />
      
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto p-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Configurações do Perfil</h1>
            <Button
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {isEditing ? (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Salvar Alterações
                </>
              ) : (
                'Editar Perfil'
              )}
            </Button>
          </div>

          {/* Cover Image */}
          <Card className="bg-white shadow-sm mb-6 overflow-hidden">
            <div className="relative h-64">
              <img
                src={artist.coverImage}
                alt="Capa"
                className="w-full h-full object-cover"
              />
              {isEditing && (
                <label
                  htmlFor="coverUpload"
                  className="absolute inset-0 bg-black/50 flex items-center justify-center cursor-pointer hover:bg-black/60 transition-colors"
                >
                  <div className="text-center">
                    <Camera className="w-12 h-12 text-white mx-auto mb-2" />
                    <p className="text-white font-medium">Alterar Capa</p>
                  </div>
                  <input
                    id="coverUpload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={() => handleImageUpload('cover')}
                  />
                </label>
              )}
            </div>
          </Card>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Profile Picture */}
            <Card className="bg-white shadow-sm lg:col-span-1">
              <div className="p-6">
                <div className="relative w-48 h-48 mx-auto mb-4">
                  <img
                    src={artist.avatar}
                    alt={artist.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                  {isEditing && (
                    <label
                      htmlFor="avatarUpload"
                      className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center cursor-pointer hover:bg-black/60 transition-colors"
                    >
                      <Camera className="w-8 h-8 text-white" />
                      <input
                        id="avatarUpload"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={() => handleImageUpload('avatar')}
                      />
                    </label>
                  )}
                </div>
                <div className="text-center space-y-4">
                  <div>
                    <p className="text-gray-600 text-sm">Seguidores</p>
                    <p className="text-2xl font-bold text-gray-900">{artist.followers?.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Ouvintes Mensais</p>
                    <p className="text-2xl font-bold text-gray-900">{artist.monthlyListeners?.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Profile Information */}
            <Card className="bg-white shadow-sm lg:col-span-2">
              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Informações do Perfil</h2>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-gray-700">Nome Artístico</Label>
                    <Input
                      id="name"
                      name="name"
                      value={artist.name}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className="disabled:opacity-70"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bio" className="text-gray-700">Biografia</Label>
                    <Textarea
                      id="bio"
                      name="bio"
                      value={artist.bio}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      rows={4}
                      className="disabled:opacity-70 resize-none"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="genre" className="text-gray-700">Gênero Musical</Label>
                      {isEditing ? (
                        <Select
                          value={artist.genre || ''}
                          onValueChange={(value) => setArtist(prev => ({ ...prev, genre: value }))}\n                          disabled={!isEditing}
                        >
                          <SelectTrigger>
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
                      ) : (
                        <Input
                          value={artist.genre || 'Pop, R&B'}
                          disabled
                          className="disabled:opacity-70"
                        />
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location" className="text-gray-700">Localização</Label>
                      <Input
                        id="location"
                        name="location"
                        value={artist.location || ''}
                        onChange={(e) => setArtist(prev => ({ ...prev, location: e.target.value }))}
                        disabled={!isEditing}
                        className="disabled:opacity-70"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-gray-700">Redes Sociais</Label>
                    <div className="space-y-3">
                      <Input
                        placeholder="Instagram"
                        disabled={!isEditing}
                        className="disabled:opacity-70"
                      />
                      <Input
                        placeholder="Twitter/X"
                        disabled={!isEditing}
                        className="disabled:opacity-70"
                      />
                      <Input
                        placeholder="YouTube"
                        disabled={!isEditing}
                        className="disabled:opacity-70"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsNew;