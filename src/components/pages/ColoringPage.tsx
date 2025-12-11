import { Palette, Heart, CloudSun, Sun, Flower } from "lucide-react";

const ColoringPage = () => {
  return (
    <div className="h-full flex flex-col justify-start space-y-2 sm:space-y-4 px-1 sm:px-2 overflow-y-auto">
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <div className="bg-gradient-to-r from-love to-pink p-1.5 sm:p-2 rounded-lg sm:rounded-xl">
          <Palette className="h-4 w-4 sm:h-6 sm:w-6 text-primary-foreground" />
        </div>
        <h2 className="text-lg sm:text-2xl font-black bg-gradient-to-r from-love to-pink text-transparent bg-clip-text text-center">
          🎨 Pinte com as Palavras!
        </h2>
      </div>

      <div className="bg-gradient-to-r from-pink/10 via-light/10 to-growth/10 p-2 sm:p-3 rounded-lg sm:rounded-xl">
        <p className="text-[10px] sm:text-sm text-foreground font-bold mb-2 sm:mb-3 text-center">
          Cada cor representa uma palavra em inglês! 🤔
        </p>
        
        <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
          <div className="flex flex-col items-center gap-1 bg-card p-1.5 sm:p-2 rounded-lg sm:rounded-xl border-2 border-red-400">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-red-500 rounded-full shadow-lg flex items-center justify-center">
              <Heart className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
            </div>
            <p className="font-black text-[10px] sm:text-sm text-foreground">LOVE</p>
            <p className="text-[8px] sm:text-xs text-muted-foreground">Vermelho</p>
          </div>

          <div className="flex flex-col items-center gap-1 bg-card p-1.5 sm:p-2 rounded-lg sm:rounded-xl border-2 border-blue-400">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-500 rounded-full shadow-lg flex items-center justify-center">
              <CloudSun className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
            </div>
            <p className="font-black text-[10px] sm:text-sm text-foreground">PEACE</p>
            <p className="text-[8px] sm:text-xs text-muted-foreground">Azul</p>
          </div>

          <div className="flex flex-col items-center gap-1 bg-card p-1.5 sm:p-2 rounded-lg sm:rounded-xl border-2 border-yellow-400">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-yellow-400 rounded-full shadow-lg flex items-center justify-center">
              <Sun className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
            </div>
            <p className="font-black text-[10px] sm:text-sm text-foreground">LIGHT</p>
            <p className="text-[8px] sm:text-xs text-muted-foreground">Amarelo</p>
          </div>

          <div className="flex flex-col items-center gap-1 bg-card p-1.5 sm:p-2 rounded-lg sm:rounded-xl border-2 border-green-400">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-500 rounded-full shadow-lg flex items-center justify-center">
              <Flower className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
            </div>
            <p className="font-black text-[10px] sm:text-sm text-foreground">HOPE</p>
            <p className="text-[8px] sm:text-xs text-muted-foreground">Verde</p>
          </div>
        </div>
      </div>

      <div className="bg-card p-3 sm:p-4 rounded-xl sm:rounded-2xl border-4 border-dashed border-primary/30 flex-1 min-h-[120px] sm:min-h-[200px] relative">
        <p className="absolute top-1 sm:top-2 left-1 sm:left-2 text-[8px] sm:text-xs text-muted-foreground font-bold bg-muted px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-lg">
          🖼️ Área para desenho
        </p>
        <div className="h-full flex items-center justify-center pt-4">
          <div className="text-center space-y-1 sm:space-y-2">
            <p className="text-xs sm:text-lg font-bold text-foreground">Desenho sugerido:</p>
            <div className="flex flex-wrap justify-center gap-1 sm:gap-3 text-[10px] sm:text-sm text-muted-foreground">
              <span className="bg-red-100 text-red-700 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full">❤️ Coração</span>
              <span className="bg-blue-100 text-blue-700 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full">🕊️ Pomba</span>
              <span className="bg-yellow-100 text-yellow-700 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full">☀️ Sol</span>
              <span className="bg-green-100 text-green-700 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full">🌸 Flor</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-accent/20 to-love/10 p-2 sm:p-3 rounded-lg sm:rounded-xl border-l-4 border-accent">
        <p className="text-[8px] sm:text-xs font-bold text-foreground text-center">
          Pense no significado antes de pintar! 🎨
        </p>
      </div>
    </div>
  );
};

export default ColoringPage;