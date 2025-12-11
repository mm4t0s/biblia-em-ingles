import { Star, Heart, Sparkles } from "lucide-react";

const CoverPage = () => {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center px-4 sm:px-6 bg-gradient-to-br from-pink/20 via-purple/10 to-heaven/20 rounded-2xl sm:rounded-3xl relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-2 sm:top-4 left-2 sm:left-4 text-light animate-float">
        <Star className="h-5 w-5 sm:h-8 sm:w-8 fill-current" />
      </div>
      <div className="absolute top-4 sm:top-8 right-4 sm:right-8 text-love animate-pulse-slow">
        <Heart className="h-6 w-6 sm:h-10 sm:w-10 fill-current" />
      </div>
      <div className="absolute bottom-8 sm:bottom-12 left-4 sm:left-8 text-heaven animate-sparkle">
        <Sparkles className="h-5 w-5 sm:h-7 sm:w-7" />
      </div>
      <div className="absolute bottom-4 sm:bottom-8 right-8 sm:right-12 text-growth animate-float" style={{ animationDelay: '1s' }}>
        <Star className="h-4 w-4 sm:h-6 sm:w-6 fill-current" />
      </div>

      <div className="space-y-4 sm:space-y-6 z-10 w-full max-w-md mx-auto">
        <div className="space-y-1 sm:space-y-2">
          <div className="inline-block bg-gradient-to-r from-primary via-accent to-secondary text-transparent bg-clip-text">
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black leading-tight drop-shadow-sm">
              Aprendendo Inglês
            </h1>
          </div>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-foreground leading-tight">
            com a Bíblia
          </h1>
          <div className="flex items-center justify-center gap-1 sm:gap-2 mt-1 sm:mt-2">
            <Sparkles className="h-4 w-4 sm:h-6 sm:w-6 text-light animate-sparkle" />
            <span className="text-xl sm:text-3xl md:text-4xl font-black bg-gradient-to-r from-love to-primary text-transparent bg-clip-text">
              para Crianças
            </span>
            <Sparkles className="h-4 w-4 sm:h-6 sm:w-6 text-light animate-sparkle" />
          </div>
        </div>

        <div className="bg-card/80 backdrop-blur-sm p-4 sm:p-6 rounded-xl sm:rounded-2xl border-2 border-primary/20 shadow-lg mx-auto">
          <p className="text-sm sm:text-lg md:text-xl text-foreground leading-relaxed font-medium">
            🌈 Palavras, desafios, desenhos e histórias para aprender inglês com a Palavra de Deus! ✨
          </p>
        </div>

        <div className="flex items-center justify-center gap-2 sm:gap-3 mt-4 sm:mt-6">
          {['bg-love', 'bg-orange', 'bg-light', 'bg-growth', 'bg-heaven', 'bg-primary'].map((color, i) => (
            <div key={i} className={`h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full ${color} animate-pulse`} style={{ animationDelay: `${i * 0.2}s` }}></div>
          ))}
        </div>

        <div className="pt-4 sm:pt-6 border-t-2 border-dashed border-primary/30">
          <p className="text-xs sm:text-sm md:text-base text-muted-foreground font-medium">
            📚 Indicado para crianças de 7 a 11 anos
          </p>
          <p className="text-[10px] sm:text-sm text-muted-foreground mt-1">
            Use em família, na célula, no culto infantil ou na escola bíblica! 🙏
          </p>
        </div>
      </div>
    </div>
  );
};

export default CoverPage;