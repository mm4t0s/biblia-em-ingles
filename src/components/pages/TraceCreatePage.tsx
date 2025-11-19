const TraceCreatePage = () => {
  const words = ["LOVE", "FAITH", "PEACE", "HOPE", "PRAYER"];

  return (
    <div className="h-full flex flex-col justify-start space-y-6 px-4 overflow-y-auto">
      <h2 className="text-4xl font-bold text-primary mb-2">Escreva e crie sua própria frase</h2>

      <div className="space-y-6">
        <div className="bg-heaven/15 p-6 rounded-lg">
          <h3 className="text-2xl font-bold text-primary mb-4">✏️ Parte 1: Trace</h3>
          <p className="text-base text-foreground font-medium mb-4">
            Contorne cada palavra em inglês com cuidado e depois copie na linha abaixo:
          </p>

          <div className="space-y-5">
            {words.map((word, index) => (
              <div key={index} className="space-y-2">
                <div className="bg-card border-2 border-dashed border-primary/30 p-4 rounded-lg">
                  <p className="text-3xl font-bold text-primary tracking-widest text-center opacity-40">
                    {word}
                  </p>
                </div>
                <div className="bg-card border-2 border-muted p-4 rounded-lg">
                  <div className="border-b-2 border-dashed border-muted-foreground/30 h-12"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-light/20 via-love/15 to-growth/15 p-6 rounded-xl border-2 border-accent/30">
          <h3 className="text-2xl font-bold text-accent mb-4">🌟 Parte 2: Create</h3>
          <p className="text-base text-foreground font-medium mb-4">
            Agora é hora de ser criativo! Escolha uma palavra em inglês e crie uma frase simples. 
            Você pode misturar inglês e português se precisar.
          </p>

          <div className="bg-card p-5 rounded-lg mb-4">
            <p className="text-sm font-semibold text-muted-foreground mb-3">Exemplos:</p>
            <ul className="space-y-2 text-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>"Jesus gives me <strong className="text-primary">PEACE</strong>."</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>"Eu tenho <strong className="text-primary">FAITH</strong> in God."</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>"God's <strong className="text-primary">LOVE</strong> é para sempre."</span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <div className="bg-card p-5 rounded-lg">
              <p className="font-semibold text-foreground mb-3">✍️ Minha frase criativa:</p>
              <div className="space-y-2">
                <div className="border-b-2 border-dashed border-primary/40 h-14"></div>
                <div className="border-b-2 border-dashed border-primary/40 h-14"></div>
              </div>
            </div>

            <div className="bg-card p-5 rounded-lg border-2 border-dashed border-accent/30 min-h-[150px]">
              <p className="font-semibold text-foreground mb-3">🎨 Desenhe algo que representa sua frase:</p>
              <div className="h-32 flex items-center justify-center text-muted-foreground text-sm">
                [Espaço para desenho]
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TraceCreatePage;
