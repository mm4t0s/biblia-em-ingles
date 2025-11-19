const FamilyChallengePage = () => {
  const days = [
    { day: 1, word: "" },
    { day: 2, word: "" },
    { day: 3, word: "" },
    { day: 4, word: "" },
    { day: 5, word: "" },
    { day: 6, word: "" },
    { day: 7, word: "" },
  ];

  return (
    <div className="h-full flex flex-col justify-start space-y-6 px-4 overflow-y-auto">
      <h2 className="text-4xl font-bold text-primary mb-2">Desafio em família – 7 dias com uma palavra em inglês</h2>

      <div className="space-y-5">
        <div className="bg-gradient-to-br from-heaven/10 via-light/10 to-love/10 p-6 rounded-xl">
          <h3 className="text-2xl font-semibold text-foreground mb-5">Como funciona o desafio:</h3>
          
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="bg-primary text-primary-foreground w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                1
              </div>
              <p className="text-base text-foreground pt-2">
                A família escolhe <strong>1 palavra em inglês por dia</strong> (pode ser do material ou outra que quiserem).
              </p>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-secondary text-card w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                2
              </div>
              <p className="text-base text-foreground pt-2">
                Lê o significado da palavra <strong>em inglês e em português</strong>.
              </p>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-accent text-card w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                3
              </div>
              <p className="text-base text-foreground pt-2">
                Procura um <strong>versículo da Bíblia</strong> que tenha a ver com essa palavra.
              </p>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-growth text-card w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                4
              </div>
              <p className="text-base text-foreground pt-2">
                Faz uma <strong>oração juntos</strong> usando essa palavra, agradecendo a Deus por algo relacionado a ela.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-muted/50 p-6 rounded-xl">
          <h3 className="text-xl font-bold text-foreground mb-4">📝 Tabela dos 7 dias:</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Preencha a tabela ao longo da semana com sua família:
          </p>

          <div className="space-y-3">
            {days.map((item, index) => (
              <div key={index} className="bg-card p-5 rounded-lg border border-border space-y-3">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                    {item.day}
                  </div>
                  <h4 className="font-bold text-lg text-foreground">Dia {item.day}</h4>
                </div>

                <div className="space-y-3 ml-2">
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground mb-1">Palavra em inglês:</p>
                    <div className="border-b-2 border-dashed border-primary/40 h-8"></div>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-muted-foreground mb-1">Versículo escolhido:</p>
                    <div className="space-y-1">
                      <div className="border-b-2 border-dashed border-muted-foreground/30 h-6"></div>
                      <div className="border-b-2 border-dashed border-muted-foreground/30 h-6"></div>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-muted-foreground mb-1">Agradecimento do dia:</p>
                    <div className="border-b-2 border-dashed border-muted-foreground/30 h-8"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-love/20 p-6 rounded-xl border-l-4 border-accent">
          <p className="text-lg font-medium text-foreground italic leading-relaxed">
            ✨ Pouco a pouco, seu filho vai guardar palavras em inglês e verdades da Palavra de Deus no coração. 
            Esse desafio cria memórias especiais e fortalece a fé em família!
          </p>
        </div>
      </div>
    </div>
  );
};

export default FamilyChallengePage;
