const CoverPage = () => {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center px-8 bg-gradient-to-br from-heaven/10 via-light/10 to-growth/10 rounded-lg">
      <div className="space-y-8">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
            Aprendendo Inglês
            <br />
            com a Bíblia
            <br />
            <span className="text-primary">para Crianças</span>
          </h1>
        </div>

        <div className="space-y-6 max-w-2xl mx-auto">
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
            Palavras, desafios, desenhos e histórias para aprender inglês com a Palavra de Deus.
          </p>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-sm md:text-base text-muted-foreground">
            Indicado para crianças de 7 a 11 anos. Use em família, na célula, no culto infantil ou na escola bíblica.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CoverPage;
