import React from 'react';
import { mockStats, mockSongs } from '../../mock';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { TrendingUp, Users, Play, Music } from 'lucide-react';
import ArtistSidebar from '../../components/Artist/ArtistSidebar';

const DashboardNew = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <ArtistSidebar />
      
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Estatísticas</h1>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-white shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Total de Reproduções
                </CardTitle>
                <Play className="w-5 h-5 text-red-600" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-900">
                  {mockStats.totalPlays.toLocaleString()}
                </div>
                <p className="text-xs text-green-600 mt-2 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +12.5% este mês
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Ouvintes Mensais
                </CardTitle>
                <Users className="w-5 h-5 text-red-600" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-900">
                  {mockStats.monthlyListeners.toLocaleString()}
                </div>
                <p className="text-xs text-green-600 mt-2 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +8.3% este mês
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Seguidores
                </CardTitle>
                <Users className="w-5 h-5 text-red-600" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-900">
                  {mockStats.followers.toLocaleString()}
                </div>
                <p className="text-xs text-green-600 mt-2 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +5.7% este mês
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Músicas Publicadas
                </CardTitle>
                <Music className="w-5 h-5 text-red-600" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-900">
                  {mockSongs.filter(s => s.artistId === 'a1').length}
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Em 2 álbuns
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="text-gray-900">Reproduções por Mês</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockStats.playsByMonth.map((item, index) => {
                    const maxPlays = Math.max(...mockStats.playsByMonth.map(p => p.plays));
                    const percentage = (item.plays / maxPlays) * 100;
                    return (
                      <div key={index}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600">{item.month}</span>
                          <span className="text-gray-900 font-semibold">{item.plays.toLocaleString()}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-red-600 to-red-800 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="text-gray-900">Top Músicas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockStats.topSongs.map((item, index) => {
                    const song = mockSongs.find(s => s.id === item.songId);
                    if (!song) return null;
                    return (
                      <div key={index} className="flex items-center gap-4">
                        <span className="text-gray-600 text-lg font-bold w-6">{index + 1}</span>
                        <img
                          src={song.coverImage}
                          alt={song.title}
                          className="w-12 h-12 rounded"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-gray-900 font-medium truncate">{song.title}</p>
                          <p className="text-gray-600 text-sm">
                            {item.plays.toLocaleString()} reproduções
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardNew;