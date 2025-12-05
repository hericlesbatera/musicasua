import React, { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Volume2, VolumeX, Download, Heart, List } from 'lucide-react';
import { usePlayer } from '../../context/PlayerContext';
import { useAuth } from '../../context/AuthContext';
import { Slider } from '../ui/slider';
import { Button } from '../ui/button';
import { toast } from '../../hooks/use-toast';
import { formatDuration } from '../../mock';

const Player = () => {
  const {
    currentSong,
    isPlaying,
    currentTime,
    duration,
    volume,
    isShuffle,
    repeatMode,
    togglePlay,
    handleNext,
    handlePrevious,
    seekTo,
    setVolume,
    toggleShuffle,
    toggleRepeat,
    queue
  } = usePlayer();

  const { isPremium } = useAuth();
  const [showQueue, setShowQueue] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  if (!currentSong) return null;

  const handleVolumeChange = (value) => {
    setVolume(value[0]);
    setIsMuted(value[0] === 0);
  };

  const toggleMute = () => {
    if (isMuted) {
      setVolume(0.7);
      setIsMuted(false);
    } else {
      setVolume(0);
      setIsMuted(true);
    }
  };

  const handleDownload = () => {
    if (!isPremium) {
      toast({
        title: 'Premium Necessário',
        description: 'Faça upgrade para baixar músicas',
        variant: 'destructive'
      });
      return;
    }
    toast({
      title: 'Download Iniciado',
      description: `Baixando ${currentSong.title}...`
    });
  };

  const handleFavorite = () => {
    setIsFavorite(!isFavorite);
    toast({
      title: isFavorite ? 'Removido dos favoritos' : 'Adicionado aos favoritos',
      description: currentSong.title
    });
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-red-600 to-red-700 border-t border-white/20 px-4 py-3 z-50 shadow-2xl">
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex items-center justify-between gap-4">
          {/* Song Info */}
          <div className="flex items-center gap-4 w-80">
            <img
              src={currentSong.coverImage}
              alt={currentSong.title}
              className="w-14 h-14 rounded object-cover shadow-lg"
            />
            <div className="flex-1 min-w-0">
              <p className="text-white font-bold truncate">{currentSong.title}</p>
              <p className="text-white/80 text-sm truncate">{currentSong.artistName}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleFavorite}
              className="hover:bg-white/20"
            >
              <Heart
                className={`w-5 h-5 ${
                  isFavorite ? 'fill-white text-white' : 'text-white'
                }`}
              />
            </Button>
          </div>

          {/* Player Controls */}
          <div className="flex-1 max-w-2xl">
            <div className="flex items-center justify-center gap-4 mb-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleShuffle}
                className={`hover:bg-white/20 ${
                  isShuffle ? 'text-white' : 'text-white/60'
                }`}
              >
                <Shuffle className="w-4 h-4" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={handlePrevious}
                className="text-white hover:bg-white/20"
              >
                <SkipBack className="w-5 h-5" />
              </Button>

              <Button
                onClick={togglePlay}
                className="w-12 h-12 rounded-full bg-white hover:bg-gray-100 text-red-600 shadow-lg"
              >
                {isPlaying ? <Pause className="w-6 h-6" fill="currentColor" /> : <Play className="w-6 h-6 ml-0.5" fill="currentColor" />}
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={handleNext}
                className="text-white hover:bg-white/20"
              >
                <SkipForward className="w-5 h-5" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={toggleRepeat}
                className={`hover:bg-white/20 ${
                  repeatMode !== 'off' ? 'text-white' : 'text-white/60'
                }`}
              >
                <Repeat className="w-4 h-4" />
                {repeatMode === 'one' && (
                  <span className="absolute text-xs font-bold">1</span>
                )}
              </Button>
            </div>

            {/* Progress Bar */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400 w-10 text-right">
                {formatDuration(Math.floor(currentTime))}
              </span>
              <Slider
                value={[currentTime]}
                max={duration || 100}
                step={0.1}
                onValueChange={(value) => seekTo(value[0])}
                className="flex-1"
              />
              <span className="text-xs text-gray-400 w-10">
                {formatDuration(Math.floor(duration))}
              </span>
            </div>
          </div>

          {/* Additional Controls */}
          <div className="flex items-center gap-2 w-80 justify-end">
            {isPremium && (
              <Button
                variant="ghost"
                size="icon"
                onClick={handleDownload}
                className="text-gray-400 hover:text-white hover:bg-red-900/20"
              >
                <Download className="w-5 h-5" />
              </Button>
            )}

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowQueue(!showQueue)}
              className="text-gray-400 hover:text-white hover:bg-red-900/20"
            >
              <List className="w-5 h-5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMute}
              className="text-gray-400 hover:text-white hover:bg-red-900/20"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-5 h-5" />
              ) : (
                <Volume2 className="w-5 h-5" />
              )}
            </Button>

            <Slider
              value={[volume]}
              max={1}
              step={0.01}
              onValueChange={handleVolumeChange}
              className="w-24"
            />
          </div>
        </div>
      </div>

      {/* Queue Popup */}
      {showQueue && (
        <div className="absolute bottom-full right-4 mb-2 w-80 max-h-96 bg-zinc-900 rounded-lg shadow-xl border border-red-900/30 overflow-hidden">
          <div className="p-4 border-b border-red-900/30">
            <h3 className="text-white font-semibold">Fila de Reprodução</h3>
            <p className="text-gray-400 text-sm">{queue.length} músicas</p>
          </div>
          <div className="overflow-y-auto max-h-80">
            {queue.map((song, index) => (
              <div
                key={song.id}
                className={`p-3 hover:bg-red-900/20 cursor-pointer ${
                  currentSong.id === song.id ? 'bg-red-900/30' : ''
                }`}
              >
                <p className="text-white text-sm font-medium truncate">{song.title}</p>
                <p className="text-gray-400 text-xs truncate">{song.artistName}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Player;