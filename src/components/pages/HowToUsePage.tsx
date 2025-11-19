const HowToUsePage = () => {
  return (
    <div className="h-full flex flex-col justify-center space-y-8 px-4">
      <h2 className="text-4xl font-bold text-primary mb-4">Como usar este mini kit</h2>

      <div className="space-y-6">
        <p className="text-lg text-foreground leading-relaxed">
          Este material foi criado especialmente para ajudar a criança a dar os primeiros passos no inglês usando a Palavra de Deus como base. É uma forma leve, divertida e cheia de significado de começar a aprender outro idioma enquanto fortalece a fé.
        </p>

        <div className="space-y-4">
          <h3 className="text-2xl font-semibold text-foreground mb-4">3 formas de usar:</h3>
          
          <div className="space-y-4">
            <div className="bg-heaven/10 p-4 rounded-lg">
              <h4 className="font-bold text-lg text-foreground mb-2">1. Em família</h4>
              <p className="text-foreground">Pais lendo com os filhos, praticando as palavras juntos e conversando sobre seu significado espiritual.</p>
            </div>

            <div className="bg-light/20 p-4 rounded-lg">
              <h4 className="font-bold text-lg text-foreground mb-2">2. No devocional infantil</h4>
              <p className="text-foreground">Usando os versículos bilíngues como parte da rotina de oração e estudo bíblico da criança.</p>
            </div>

            <div className="bg-growth/20 p-4 rounded-lg">
              <h4 className="font-bold text-lg text-foreground mb-2">3. Na igreja ou escola bíblica</h4>
              <p className="text-foreground">Como jogo, dinâmica ou atividade em grupo para tornar o aprendizado ainda mais animado.</p>
            </div>
          </div>
        </div>

        <div className="mt-8 p-6 bg-love/20 rounded-lg border-l-4 border-accent">
          <p className="text-lg font-medium text-foreground italic">
            "O objetivo não é falar tudo perfeito, mas conectar fé e aprendizado de um jeito leve, alegre e constante."
          </p>
        </div>
      </div>
    </div>
  );
};

export default HowToUsePage;
