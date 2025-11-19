const StoryPage = () => {
  return (
    <div className="h-full flex flex-col justify-center space-y-6 px-4">
      <h2 className="text-4xl font-bold text-primary mb-2">História curta: Jesus é a Luz</h2>

      <div className="bg-light/20 p-5 rounded-lg">
        <p className="text-base text-foreground font-medium mb-3">
          📖 <strong>Palavras em inglês que você vai usar:</strong>
        </p>
        <div className="flex flex-wrap gap-3">
          <span className="bg-heaven text-primary-foreground px-4 py-2 rounded-lg font-bold">LIGHT</span>
          <span className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-bold">PEACE</span>
          <span className="bg-secondary text-card px-4 py-2 rounded-lg font-bold">LOVE</span>
          <span className="bg-accent text-card px-4 py-2 rounded-lg font-bold">HOPE</span>
          <span className="bg-growth text-card px-4 py-2 rounded-lg font-bold">FAITH</span>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-gradient-to-br from-heaven/10 via-light/15 to-love/10 p-8 rounded-xl border-2 border-primary/20">
          <div className="space-y-5 text-lg text-foreground leading-relaxed">
            <p>
              Quando Jesus nasceu, uma grande estrela apareceu no céu. Essa estrela era como 
              uma <span className="inline-block border-b-2 border-dashed border-primary px-2 py-1 min-w-[120px] text-center">_______</span> (LIGHT) 
              que guiou os homens sábios até o menino Jesus.
            </p>

            <p>
              Hoje, Jesus continua sendo a <span className="inline-block border-b-2 border-dashed border-primary px-2 py-1 min-w-[120px] text-center">_______</span> (LIGHT) 
              do mundo. Quando estamos tristes ou com medo, Ele traz <span className="inline-block border-b-2 border-dashed border-primary px-2 py-1 min-w-[120px] text-center">_______</span> (PEACE) 
              para o nosso coração.
            </p>

            <p>
              A Bíblia nos ensina que Deus é <span className="inline-block border-b-2 border-dashed border-primary px-2 py-1 min-w-[120px] text-center">_______</span> (LOVE). 
              Esse amor nunca acaba e está sempre conosco, mesmo nos dias difíceis. Quando confiamos em Jesus, 
              encontramos <span className="inline-block border-b-2 border-dashed border-primary px-2 py-1 min-w-[120px] text-center">_______</span> (HOPE) 
              para continuar caminhando.
            </p>

            <p>
              Nossa <span className="inline-block border-b-2 border-dashed border-primary px-2 py-1 min-w-[120px] text-center">_______</span> (FAITH) 
              nos ajuda a acreditar que, mesmo quando não entendemos tudo, Deus está no controle 
              e cuida de nós com muito carinho.
            </p>
          </div>
        </div>

        <div className="bg-muted p-5 rounded-lg">
          <p className="text-base text-foreground font-medium">
            ✍️ <strong>Agora é sua vez:</strong> Escreva nos espaços em branco a palavra em inglês certa. 
            Pense bem no significado de cada frase antes de completar!
          </p>
        </div>
      </div>
    </div>
  );
};

export default StoryPage;
