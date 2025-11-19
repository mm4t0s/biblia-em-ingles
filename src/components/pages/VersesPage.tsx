const VersesPage = () => {
  const verses = [
    {
      english: "God is love.",
      portuguese: "Deus é amor.",
      reference: "1 John 4:8 / 1 João 4:8",
    },
    {
      english: "The Lord is my shepherd.",
      portuguese: "O Senhor é o meu pastor.",
      reference: "Psalm 23:1 / Salmo 23:1",
    },
    {
      english: "Jesus is the light of the world.",
      portuguese: "Jesus é a luz do mundo.",
      reference: "John 8:12 / João 8:12",
    },
    {
      english: "In God I trust.",
      portuguese: "Em Deus eu confio.",
      reference: "Psalm 56:4 / Salmo 56:4",
    },
  ];

  return (
    <div className="h-full flex flex-col justify-center space-y-8 px-4">
      <h2 className="text-4xl font-bold text-primary mb-4">
        Versículos simples em inglês e português
      </h2>

      <div className="space-y-6">
        {verses.map((verse, index) => (
          <div
            key={index}
            className="bg-gradient-to-r from-heaven/10 via-light/10 to-growth/10 p-6 rounded-lg border-l-4 border-primary shadow-sm"
          >
            <p className="text-xl font-semibold text-primary mb-2">{verse.english}</p>
            <p className="text-xl text-foreground mb-3">{verse.portuguese}</p>
            <p className="text-sm text-muted-foreground italic">{verse.reference}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 p-6 bg-muted rounded-lg">
        <p className="text-base text-foreground font-medium">
          ✂️ <strong>Instrução:</strong> Recorte os cartões, cole no quarto ou no caderno da criança e leia em voz alta em inglês e português.
        </p>
      </div>
    </div>
  );
};

export default VersesPage;
