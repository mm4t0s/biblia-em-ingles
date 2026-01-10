import { BookOpen, Heart, Users, Lightbulb, Star } from "lucide-react";

const OrientationPage = () => {
  return (
    <div className="h-full flex flex-col justify-start space-y-3 sm:space-y-4 px-1 sm:px-2 overflow-y-auto">
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <div className="bg-gradient-to-r from-primary to-accent p-2 sm:p-3 rounded-xl sm:rounded-2xl">
          <BookOpen className="h-5 w-5 sm:h-8 sm:w-8 text-primary-foreground" />
        </div>
        <h2 className="text-xl sm:text-3xl font-black bg-gradient-to-r from-primary to-accent text-transparent bg-clip-text text-center">
          Orientação para pais
        </h2>
      </div>

      <div className="bg-gradient-to-br from-pink/10 via-card to-heaven/10 p-3 sm:p-4 rounded-xl sm:rounded-2xl border-2 border-primary/20">
        <p className="text-xs sm:text-base text-foreground leading-relaxed text-center">
          ✨ Este material une <strong className="text-primary">fé</strong> e <strong className="text-secondary">inglês</strong> de forma natural!
        </p>
      </div>

      <div className="space-y-2 sm:space-y-3">
        <div className="flex items-center justify-center gap-2">
          <Lightbulb className="h-4 w-4 sm:h-6 sm:w-6 text-light" />
          <h3 className="text-base sm:text-xl font-bold text-foreground">3 dicas de uso:</h3>
        </div>
        
        <div className="space-y-2 sm:space-y-3">
          <div className="bg-gradient-to-r from-love/20 to-pink/10 p-3 sm:p-4 rounded-xl sm:rounded-2xl border-l-4 border-love flex gap-2 sm:gap-3">
            <div className="bg-love text-primary-foreground w-7 h-7 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-black text-sm sm:text-lg flex-shrink-0">
              1
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-xs sm:text-base text-foreground mb-0.5 sm:mb-1 flex items-center gap-1 sm:gap-2">
                <Heart className="h-3 w-3 sm:h-4 sm:w-4 text-love" /> Em família
              </h4>
              <p className="text-[10px] sm:text-sm text-foreground">
                Façam as atividades juntos! Leiam em voz alta e conversem sobre o significado.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-light/20 to-orange/10 p-3 sm:p-4 rounded-xl sm:rounded-2xl border-l-4 border-light flex gap-2 sm:gap-3">
            <div className="bg-light text-foreground w-7 h-7 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-black text-sm sm:text-lg flex-shrink-0">
              2
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-xs sm:text-base text-foreground mb-0.5 sm:mb-1 flex items-center gap-1 sm:gap-2">
                <Star className="h-3 w-3 sm:h-4 sm:w-4 text-light" /> No devocional
              </h4>
              <p className="text-[10px] sm:text-sm text-foreground">
                Use como complemento ao tempo de oração e leitura bíblica da criança.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-growth/20 to-teal/10 p-3 sm:p-4 rounded-xl sm:rounded-2xl border-l-4 border-growth flex gap-2 sm:gap-3">
            <div className="bg-growth text-primary-foreground w-7 h-7 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-black text-sm sm:text-lg flex-shrink-0">
              3
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-xs sm:text-base text-foreground mb-0.5 sm:mb-1 flex items-center gap-1 sm:gap-2">
                <Users className="h-3 w-3 sm:h-4 sm:w-4 text-growth" /> Em grupo
              </h4>
              <p className="text-[10px] sm:text-sm text-foreground">
                Faça em grupo na igreja ou escola bíblica! Crie jogos e dinâmicas.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-primary/20 via-accent/20 to-secondary/20 p-3 sm:p-4 rounded-xl sm:rounded-2xl border-2 border-dashed border-primary/40">
        <p className="text-xs sm:text-base font-bold text-foreground text-center leading-relaxed">
          💜 "Mais importante do que falar perfeito é guardar a Palavra no coração." 💜
        </p>
      </div>
    </div>
  );
};

export default OrientationPage;