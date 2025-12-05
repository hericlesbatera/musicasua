import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Music, Mail } from 'lucide-react';
import { toast } from '../hooks/use-toast';

const LoginWhite = () => {
  const [email, setEmail] = useState('');
  const [userType, setUserType] = useState('user');
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleEmailLogin = (e) => {
    e.preventDefault();
    if (!email) {
      toast({
        title: 'Erro',
        description: 'Por favor, insira seu email',
        variant: 'destructive'
      });
      return;
    }
    login(email, userType);
    toast({
      title: 'Login realizado!',
      description: `Bem-vindo como ${userType === 'artist' ? 'Artista' : 'Usuário'}`
    });
    navigate('/');
  };

  const handleGoogleLogin = () => {
    loginWithGoogle(userType);
    toast({
      title: 'Login realizado!',
      description: `Bem-vindo como ${userType === 'artist' ? 'Artista' : 'Usuário'}`
    });
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Music className="w-12 h-12 text-red-600" />
            <h1 className="text-4xl font-bold text-black">RedMusic</h1>
          </div>
          <p className="text-gray-600">Milhares de músicas ao seu alcance</p>
        </div>

        <Card className="bg-white border-gray-200 shadow-lg">
          <CardHeader>
            <CardTitle className="text-black">Entrar ou Registrar</CardTitle>
            <CardDescription className="text-gray-600">
              Escolha como você deseja acessar a plataforma
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={userType} onValueChange={setUserType} className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-gray-100">
                <TabsTrigger value="user" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">
                  Usuário
                </TabsTrigger>
                <TabsTrigger value="artist" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">
                  Artista
                </TabsTrigger>
              </TabsList>

              <TabsContent value="user" className="space-y-4 mt-4">
                <p className="text-sm text-gray-600">
                  Acesse como usuário para ouvir músicas, criar playlists e muito mais.
                </p>
              </TabsContent>

              <TabsContent value="artist" className="space-y-4 mt-4">
                <p className="text-sm text-gray-600">
                  Acesse como artista para fazer upload de suas músicas, gerenciar seu perfil e acompanhar estatísticas.
                </p>
              </TabsContent>
            </Tabs>

            <form onSubmit={handleEmailLogin} className="space-y-4 mt-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-black">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white border-gray-300 text-black"
                />
              </div>

              <Button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white">
                <Mail className="w-4 h-4 mr-2" />
                Continuar com Email
              </Button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-gray-500">Ou</span>
              </div>
            </div>

            <Button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full bg-white hover:bg-gray-50 text-black border border-gray-300"
            >
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continuar com Google
            </Button>
          </CardContent>
        </Card>

        <p className="text-center text-gray-500 text-sm mt-6">
          Ao continuar, você concorda com nossos Termos de Serviço e Política de Privacidade
        </p>
      </div>
    </div>
  );
};

export default LoginWhite;