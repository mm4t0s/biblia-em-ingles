const VocabularyPage1 = () => {
  const vocabulary = [
    { english: "GOD", portuguese: "Deus" },
    { english: "JESUS", portuguese: "Jesus" },
    { english: "BIBLE", portuguese: "Bíblia" },
    { english: "LOVE", portuguese: "Amor" },
    { english: "FAITH", portuguese: "Fé" },
  ];

  return (
    <div className="h-full flex flex-col justify-center space-y-8 px-4">
      <h2 className="text-4xl font-bold text-primary mb-4">
        Palavrinhas bíblicas em inglês – Parte 1
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {vocabulary.map((word, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-heaven/20 to-light/20 p-8 rounded-xl shadow-md border-2 border-primary/20 text-center"
          >
            <p className="text-3xl font-bold text-primary mb-2">{word.english}</p>
            <p className="text-2xl text-foreground">{word.portuguese}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 p-6 bg-muted rounded-lg">
        <p className="text-base text-foreground font-medium">
          💡 <strong>Instrução para os pais:</strong> Leia a palavra em inglês, peça para a criança repetir e depois pergunte o significado em português.
        </p>
      </div>
    </div>
  );
};

export default VocabularyPage1;
