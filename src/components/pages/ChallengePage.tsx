const ChallengePage = () => {
  return (
    <div className="h-full flex flex-col justify-center space-y-8 px-4">
      <h2 className="text-4xl font-bold text-primary mb-4">
        Desafio em família – 7 dias com uma palavrinha em inglês
      </h2>

      <div className="space-y-6">
        <div className="bg-gradient-to-br from-heaven/10 via-light/10 to-love/10 p-8 rounded-xl">
          <h3 className="text-2xl font-semibold text-foreground mb-6">Como funciona o desafio:</h3>
          
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="bg-primary text-primary-foreground w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                1
              </div>
              <p className="text-lg text-foreground pt-1">
                A família escolhe <strong>1 palavra em inglês por dia</strong>.
              </p>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-secondary text-card w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                2
              </div>
              <p className="text-lg text-foreground pt-1">
                Lê a palavra <strong>em inglês e em português</strong>.
              </p>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-accent text-card w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                3
              </div>
              <p className="text-lg text-foreground pt-1">
                Conversa com a criança sobre <strong>o que essa palavra lembra sobre Deus</strong>.
              </p>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-growth text-card w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                4
              </div>
              <p className="text-lg text-foreground pt-1">
                Faz uma oração usando a palavra <em>(exemplo com "PEACE – Paz")</em>.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 p-8 bg-love/20 rounded-xl border-l-4 border-accent">
          <p className="text-xl font-medium text-foreground italic leading-relaxed">
            ✨ Pouco a pouco, seu filho vai guardar palavras em inglês e verdades da Palavra de Deus no coração.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChallengePage;
