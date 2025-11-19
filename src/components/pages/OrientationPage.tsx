const OrientationPage = () => {
  return (
    <div className="h-full flex flex-col justify-center space-y-6 px-4">
      <h2 className="text-4xl font-bold text-primary mb-2">Orientação para pais e líderes</h2>

      <div className="space-y-5">
        <p className="text-lg text-foreground leading-relaxed">
          Este material foi criado para unir fé e aprendizado de inglês de forma natural e significativa. 
          As atividades envolvem leitura, escrita, reflexão e criatividade, ajudando a criança a pensar 
          e não apenas repetir palavras. O adulto pode ajudar com a pronúncia, mas não precisa ser perfeito 
          – o importante é criar um momento de conexão entre a Palavra de Deus e um novo idioma.
        </p>

        <div className="space-y-4">
          <h3 className="text-2xl font-semibold text-foreground mb-3">3 dicas práticas de uso:</h3>
          
          <div className="space-y-3">
            <div className="bg-heaven/10 p-5 rounded-lg border-l-4 border-primary">
              <h4 className="font-bold text-lg text-foreground mb-2">1. Como usar em família</h4>
              <p className="text-foreground">
                Reserve um momento do dia para fazer as atividades juntos. Leiam as palavras em voz alta, 
                conversem sobre o significado bíblico e deixem a criança explicar o que entendeu. 
                Transforme em um momento de devocional leve e divertido.
              </p>
            </div>

            <div className="bg-light/20 p-5 rounded-lg border-l-4 border-light">
              <h4 className="font-bold text-lg text-foreground mb-2">2. Como usar em devocional</h4>
              <p className="text-foreground">
                Use as atividades como complemento ao tempo de oração e leitura bíblica da criança. 
                As palavras e versículos podem servir como ponto de partida para conversas mais profundas 
                sobre fé, sempre conectando inglês com verdades espirituais.
              </p>
            </div>

            <div className="bg-growth/20 p-5 rounded-lg border-l-4 border-secondary">
              <h4 className="font-bold text-lg text-foreground mb-2">3. Como usar em sala de aula / célula</h4>
              <p className="text-foreground">
                As atividades podem ser feitas em grupo, incentivando as crianças a ajudarem umas às outras. 
                Você pode criar jogos, competições saudáveis ou momentos de partilha onde cada criança 
                compartilha sua atividade favorita ou palavra que mais tocou seu coração.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 p-6 bg-love/20 rounded-lg border-l-4 border-accent">
          <p className="text-lg font-medium text-foreground italic leading-relaxed">
            "Mais importante do que falar perfeito é guardar a Palavra no coração enquanto aprende algo novo."
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrientationPage;
