import { Star, Heart, Sparkles, BookOpen, Globe, Church, Users, CheckCircle, Zap } from "lucide-react";

const CoverPage = () => {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center px-2 sm:px-6 py-2 sm:py-6 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-love/30 via-primary/20 to-heaven/30 animate-pulse-slow" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-light/20 via-transparent to-transparent" />
      
      {/* Floating decorative elements - hidden on very small screens */}
      <div className="absolute top-1 left-1 sm:top-4 sm:left-4 text-light animate-float">
        <Star className="h-4 w-4 sm:h-10 sm:w-10 fill-current drop-shadow-lg" />
      </div>
      <div className="absolute top-2 right-2 sm:top-6 sm:right-8 text-love animate-pulse-slow">
        <Heart className="h-5 w-5 sm:h-12 sm:w-12 fill-current drop-shadow-lg" />
      </div>

      {/* Main Content */}
      <div className="z-10 w-full max-w-lg mx-auto space-y-1.5 sm:space-y-4">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-1 bg-gradient-to-r from-love to-primary text-white px-2 py-0.5 sm:px-4 sm:py-1.5 rounded-full text-[8px] sm:text-sm font-bold shadow-lg animate-bounce-slow">
          <Zap className="h-2.5 w-2.5 sm:h-4 sm:w-4" />
          <span>+18 ATIVIDADES DIVERTIDAS!</span>
          <Zap className="h-2.5 w-2.5 sm:h-4 sm:w-4" />
        </div>

        {/* Title */}
        <div className="space-y-0">
          <h1 className="text-2xl sm:text-5xl md:text-6xl font-black leading-none">
            <span className="bg-gradient-to-r from-primary via-love to-orange text-transparent bg-clip-text">
              Aprendendo
            </span>
          </h1>
          <h1 className="text-3xl sm:text-6xl md:text-7xl font-black leading-none">
            <span className="bg-gradient-to-r from-heaven via-teal to-growth text-transparent bg-clip-text">
              INGLÊS
            </span>
          </h1>
          <h2 className="text-base sm:text-3xl md:text-4xl font-bold text-foreground flex items-center justify-center gap-1 sm:gap-2">
            <Church className="h-4 w-4 sm:h-7 sm:w-7 text-primary" />
            com a Bíblia
            <Church className="h-4 w-4 sm:h-7 sm:w-7 text-primary" />
          </h2>
          <div className="flex items-center justify-center gap-1">
            <Sparkles className="h-3 w-3 sm:h-6 sm:w-6 text-light animate-sparkle" />
            <span className="text-lg sm:text-4xl md:text-5xl font-black bg-gradient-to-r from-love via-pink to-primary text-transparent bg-clip-text">
              para Crianças
            </span>
            <Sparkles className="h-3 w-3 sm:h-6 sm:w-6 text-light animate-sparkle" />
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-2 gap-1 sm:gap-3 px-1">
          {[
            { icon: BookOpen, text: "Vocabulário Bíblico", color: "bg-heaven/20 text-heaven border-heaven/30" },
            { icon: Globe, text: "Inglês Divertido", color: "bg-growth/20 text-growth border-growth/30" },
            { icon: Heart, text: "Valores Cristãos", color: "bg-love/20 text-love border-love/30" },
            { icon: Users, text: "Para Toda Família", color: "bg-orange/20 text-orange border-orange/30" },
          ].map((item, i) => (
            <div 
              key={i} 
              className={`flex items-center gap-1 p-1.5 sm:p-3 rounded-lg border ${item.color} backdrop-blur-sm shadow-sm`}
            >
              <item.icon className="h-3 w-3 sm:h-5 sm:w-5 flex-shrink-0" />
              <span className="text-[8px] sm:text-xs font-bold leading-tight">{item.text}</span>
            </div>
          ))}
        </div>

        {/* Description Card */}
        <div className="bg-card/90 backdrop-blur-md p-2 sm:p-5 rounded-lg sm:rounded-2xl border border-primary/30 shadow-lg mx-1">
          <p className="text-[10px] sm:text-lg text-foreground leading-snug font-semibold">
            🌈 Palavras, jogos, desenhos e histórias para aprender inglês com a Palavra de Deus! ✨
          </p>
          <div className="flex flex-wrap items-center justify-center gap-0.5 sm:gap-2 mt-1 sm:mt-3">
            {['Caça-palavras', 'Cruzadinha', 'Colorir', 'Conectar', 'Decodificar'].map((activity, i) => (
              <span key={i} className="inline-flex items-center gap-0.5 bg-primary/10 text-primary px-1.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[7px] sm:text-xs font-medium">
                <CheckCircle className="h-2 w-2 sm:h-3 sm:w-3" />
                {activity}
              </span>
            ))}
          </div>
        </div>

        {/* Age indicator */}
        <div className="flex items-center justify-center gap-2 sm:gap-4">
          <div className="h-0.5 w-6 sm:w-12 bg-gradient-to-r from-transparent to-primary/50 rounded-full" />
          <div className="bg-gradient-to-r from-primary to-love text-white px-3 py-1 sm:px-6 sm:py-2 rounded-full shadow-lg">
            <p className="text-[10px] sm:text-sm font-bold">📚 7 a 11 anos</p>
          </div>
          <div className="h-0.5 w-6 sm:w-12 bg-gradient-to-l from-transparent to-love/50 rounded-full" />
        </div>

        {/* Use cases */}
        <div className="flex flex-wrap items-center justify-center gap-1 px-1">
          {['👨‍👩‍👧‍👦 Família', '⛪ Culto Infantil', '📖 Escola Bíblica', '🏠 Célula'].map((use, i) => (
            <span key={i} className="bg-muted/80 text-foreground px-1.5 py-0.5 sm:px-3 sm:py-1.5 rounded-md text-[8px] sm:text-xs font-medium shadow-sm border border-border">
              {use}
            </span>
          ))}
        </div>

        {/* Rainbow dots */}
        <div className="flex items-center justify-center gap-1 sm:gap-2">
          {['bg-love', 'bg-orange', 'bg-light', 'bg-growth', 'bg-heaven', 'bg-primary', 'bg-pink'].map((color, i) => (
            <div 
              key={i} 
              className={`h-1.5 w-1.5 sm:h-3 sm:w-3 rounded-full ${color} animate-pulse shadow-md`} 
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CoverPage;