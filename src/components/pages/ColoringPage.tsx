import { Palette, Heart, CloudSun, Sun, Flower } from "lucide-react";

const ColoringPage = () => {
  return (
    <div className="h-full flex flex-col justify-start space-y-4 px-2 overflow-y-auto">
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-r from-love to-pink p-2 rounded-xl">
          <Palette className="h-6 w-6 text-primary-foreground" />
        </div>
        <h2 className="text-2xl font-black bg-gradient-to-r from-love to-pink text-transparent bg-clip-text">
          🎨 Pinte com as Palavras em Inglês!
        </h2>
      </div>

      <div className="bg-gradient-to-r from-pink/10 via-light/10 to-growth/10 p-3 rounded-xl">
        <p className="text-sm text-foreground font-bold mb-3">
          Cada cor representa uma palavra em inglês. Pense no significado antes de pintar! 🤔
        </p>
        
        <div className="grid grid-cols-4 gap-2">
          <div className="flex flex-col items-center gap-1 bg-card p-2 rounded-xl border-2 border-red-400">
            <div className="w-10 h-10 bg-red-500 rounded-full shadow-lg flex items-center justify-center">
              <Heart className="h-5 w-5 text-white" />
            </div>
            <p className="font-black text-sm text-foreground">LOVE</p>
            <p className="text-xs text-muted-foreground">Vermelho</p>
          </div>

          <div className="flex flex-col items-center gap-1 bg-card p-2 rounded-xl border-2 border-blue-400">
            <div className="w-10 h-10 bg-blue-500 rounded-full shadow-lg flex items-center justify-center">
              <CloudSun className="h-5 w-5 text-white" />
            </div>
            <p className="font-black text-sm text-foreground">PEACE</p>
            <p className="text-xs text-muted-foreground">Azul</p>
          </div>

          <div className="flex flex-col items-center gap-1 bg-card p-2 rounded-xl border-2 border-yellow-400">
            <div className="w-10 h-10 bg-yellow-400 rounded-full shadow-lg flex items-center justify-center">
              <Sun className="h-5 w-5 text-white" />
            </div>
            <p className="font-black text-sm text-foreground">LIGHT</p>
            <p className="text-xs text-muted-foreground">Amarelo</p>
          </div>

          <div className="flex flex-col items-center gap-1 bg-card p-2 rounded-xl border-2 border-green-400">
            <div className="w-10 h-10 bg-green-500 rounded-full shadow-lg flex items-center justify-center">
              <Flower className="h-5 w-5 text-white" />
            </div>
            <p className="font-black text-sm text-foreground">HOPE</p>
            <p className="text-xs text-muted-foreground">Verde</p>
          </div>
        </div>
      </div>

      <div className="bg-card p-4 rounded-2xl border-4 border-dashed border-primary/30 flex-1 min-h-[200px] relative">
        <p className="absolute top-2 left-2 text-xs text-muted-foreground font-bold bg-muted px-2 py-1 rounded-lg">
          🖼️ Área para desenho
        </p>
        <div className="h-full flex items-center justify-center">
          <div className="text-center space-y-2">
            <p className="text-lg font-bold text-foreground">Desenho sugerido:</p>
            <div className="flex flex-wrap justify-center gap-3 text-sm text-muted-foreground">
              <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full">❤️ Coração</span>
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">🕊️ Pomba</span>
              <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">☀️ Sol</span>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">🌸 Flor</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-accent/20 to-love/10 p-3 rounded-xl border-l-4 border-accent">
        <p className="text-xs font-bold text-foreground">
          📝 <strong>Instruções:</strong>
        </p>
        <ul className="text-xs mt-1 space-y-1 text-foreground">
          <li>• <span className="text-red-600 font-bold">VERMELHO</span> = tudo que representa <strong>LOVE</strong> (amor)</li>
          <li>• <span className="text-blue-600 font-bold">AZUL</span> = o que te lembra <strong>PEACE</strong> (paz)</li>
          <li>• <span className="text-yellow-600 font-bold">AMARELO</span> = o que te lembra <strong>LIGHT</strong> (luz)</li>
          <li>• <span className="text-green-600 font-bold">VERDE</span> = o que te lembra <strong>HOPE</strong> (esperança)</li>
        </ul>
      </div>
    </div>
  );
};

export default ColoringPage;