import { Star, Heart, Sparkles } from "lucide-react";

const CoverPage = () => {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center px-6 bg-gradient-to-br from-pink/20 via-purple/10 to-heaven/20 rounded-3xl relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-4 left-4 text-light animate-float">
        <Star className="h-8 w-8 fill-current" />
      </div>
      <div className="absolute top-8 right-8 text-love animate-pulse-slow">
        <Heart className="h-10 w-10 fill-current" />
      </div>
      <div className="absolute bottom-12 left-8 text-heaven animate-sparkle">
        <Sparkles className="h-7 w-7" />
      </div>
      <div className="absolute bottom-8 right-12 text-growth animate-float" style={{ animationDelay: '1s' }}>
        <Star className="h-6 w-6 fill-current" />
      </div>
      <div className="absolute top-1/4 right-4 text-orange animate-bounce-slow">
        <Star className="h-5 w-5 fill-current" />
      </div>
      <div className="absolute bottom-1/3 left-4 text-teal animate-pulse-slow" style={{ animationDelay: '0.5s' }}>
        <Heart className="h-6 w-6 fill-current" />
      </div>

      <div className="space-y-6 z-10">
        <div className="space-y-2">
          <div className="inline-block bg-gradient-to-r from-primary via-accent to-secondary text-transparent bg-clip-text">
            <h1 className="text-4xl md:text-5xl font-black leading-tight drop-shadow-sm">
              Aprendendo Inglês
            </h1>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-foreground leading-tight">
            com a Bíblia
          </h1>
          <div className="flex items-center justify-center gap-2 mt-2">
            <Sparkles className="h-6 w-6 text-light animate-sparkle" />
            <span className="text-3xl md:text-4xl font-black bg-gradient-to-r from-love to-primary text-transparent bg-clip-text">
              para Crianças
            </span>
            <Sparkles className="h-6 w-6 text-light animate-sparkle" />
          </div>
        </div>

        <div className="max-w-xl mx-auto bg-card/80 backdrop-blur-sm p-6 rounded-2xl border-2 border-primary/20 shadow-lg">
          <p className="text-lg md:text-xl text-foreground leading-relaxed font-medium">
            🌈 Palavras, desafios, desenhos e histórias para aprender inglês com a Palavra de Deus! ✨
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 mt-6">
          <div className="h-2 w-2 rounded-full bg-love animate-pulse"></div>
          <div className="h-2 w-2 rounded-full bg-orange animate-pulse" style={{ animationDelay: '0.2s' }}></div>
          <div className="h-2 w-2 rounded-full bg-light animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          <div className="h-2 w-2 rounded-full bg-growth animate-pulse" style={{ animationDelay: '0.6s' }}></div>
          <div className="h-2 w-2 rounded-full bg-heaven animate-pulse" style={{ animationDelay: '0.8s' }}></div>
          <div className="h-2 w-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="mt-8 pt-6 border-t-2 border-dashed border-primary/30">
          <p className="text-sm md:text-base text-muted-foreground font-medium">
            📚 Indicado para crianças de 7 a 11 anos
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            Use em família, na célula, no culto infantil ou na escola bíblica! 🙏
          </p>
        </div>
      </div>
    </div>
  );
};

export default CoverPage;