const TracePage = () => {
  const words = ["GOD", "JESUS", "LOVE", "FAITH", "PEACE", "HOPE"];

  return (
    <div className="h-full flex flex-col justify-center space-y-8 px-4">
      <h2 className="text-4xl font-bold text-primary mb-4">
        Trace & Learn – Contorne e copie as palavrinhas
      </h2>

      <div className="space-y-6">
        <div className="bg-light/20 p-6 rounded-lg">
          <p className="text-lg text-foreground font-medium mb-4">
            ✏️ <strong>Instrução:</strong> Contorne a palavra em inglês e depois copie logo abaixo:
          </p>
        </div>

        <div className="space-y-6">
          {words.map((word, index) => (
            <div key={index} className="space-y-3">
              <div className="bg-card border-2 border-dashed border-primary/30 p-6 rounded-lg">
                <p className="text-4xl font-bold text-primary tracking-widest text-center opacity-40">
                  {word}
                </p>
              </div>
              <div className="bg-card border-2 border-muted p-6 rounded-lg h-20">
                <div className="border-b-2 border-dashed border-muted-foreground/30 h-full"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TracePage;
