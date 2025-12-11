import { BookOpen, Heart, Users, Lightbulb, Star } from "lucide-react";

const OrientationPage = () => {
  return (
    <div className="h-full flex flex-col justify-start space-y-4 px-2 overflow-y-auto">
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-r from-primary to-accent p-3 rounded-2xl">
          <BookOpen className="h-8 w-8 text-primary-foreground" />
        </div>
        <h2 className="text-3xl font-black bg-gradient-to-r from-primary to-accent text-transparent bg-clip-text">
          Orientação para pais e líderes
        </h2>
      </div>

      <div className="bg-gradient-to-br from-pink/10 via-card to-heaven/10 p-4 rounded-2xl border-2 border-primary/20">
        <p className="text-base text-foreground leading-relaxed">
          ✨ Este material foi criado para unir <strong className="text-primary">fé</strong> e <strong className="text-secondary">aprendizado de inglês</strong> de forma natural e significativa! 
          As atividades envolvem leitura, escrita, reflexão e criatividade, ajudando a criança a <strong className="text-accent">pensar</strong> 
          e não apenas repetir palavras.
        </p>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Lightbulb className="h-6 w-6 text-light" />
          <h3 className="text-xl font-bold text-foreground">3 dicas práticas de uso:</h3>
        </div>
        
        <div className="space-y-3">
          <div className="bg-gradient-to-r from-love/20 to-pink/10 p-4 rounded-2xl border-l-4 border-love flex gap-3">
            <div className="bg-love text-primary-foreground w-10 h-10 rounded-full flex items-center justify-center font-black text-lg flex-shrink-0">
              1
            </div>
            <div>
              <h4 className="font-bold text-base text-foreground mb-1 flex items-center gap-2">
                <Heart className="h-4 w-4 text-love" /> Como usar em família
              </h4>
              <p className="text-sm text-foreground">
                Reserve um momento do dia para fazer as atividades juntos. Leiam as palavras em voz alta, 
                conversem sobre o significado bíblico e deixem a criança explicar o que entendeu!
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-light/20 to-orange/10 p-4 rounded-2xl border-l-4 border-light flex gap-3">
            <div className="bg-light text-foreground w-10 h-10 rounded-full flex items-center justify-center font-black text-lg flex-shrink-0">
              2
            </div>
            <div>
              <h4 className="font-bold text-base text-foreground mb-1 flex items-center gap-2">
                <Star className="h-4 w-4 text-light" /> Como usar em devocional
              </h4>
              <p className="text-sm text-foreground">
                Use as atividades como complemento ao tempo de oração e leitura bíblica da criança. 
                As palavras e versículos podem servir como ponto de partida para conversas mais profundas!
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-growth/20 to-teal/10 p-4 rounded-2xl border-l-4 border-growth flex gap-3">
            <div className="bg-growth text-primary-foreground w-10 h-10 rounded-full flex items-center justify-center font-black text-lg flex-shrink-0">
              3
            </div>
            <div>
              <h4 className="font-bold text-base text-foreground mb-1 flex items-center gap-2">
                <Users className="h-4 w-4 text-growth" /> Como usar em grupo
              </h4>
              <p className="text-sm text-foreground">
                As atividades podem ser feitas em grupo, incentivando as crianças a ajudarem umas às outras. 
                Crie jogos e competições saudáveis!
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-primary/20 via-accent/20 to-secondary/20 p-4 rounded-2xl border-2 border-dashed border-primary/40">
        <p className="text-base font-bold text-foreground text-center leading-relaxed">
          💜 "Mais importante do que falar perfeito é guardar a Palavra no coração enquanto aprende algo novo." 💜
        </p>
      </div>
    </div>
  );
};

export default OrientationPage;