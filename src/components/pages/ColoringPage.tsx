const ColoringPage = () => {
  return (
    <div className="h-full flex flex-col justify-center space-y-6 px-4">
      <h2 className="text-4xl font-bold text-primary mb-2">Pinte seguindo as palavras em inglês</h2>

      <div className="space-y-5">
        <div className="bg-gradient-to-r from-love/20 via-light/20 to-growth/20 p-6 rounded-lg">
          <p className="text-lg text-foreground mb-4 font-medium">
            🎨 <strong>Instruções:</strong> Cada cor representa uma palavra em inglês. Pense no significado 
            de cada palavra antes de pintar!
          </p>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 bg-card p-4 rounded-lg border-2 border-red-500/50">
              <div className="w-12 h-12 bg-red-500 rounded-lg shadow-md"></div>
              <div>
                <p className="font-bold text-xl text-foreground">LOVE</p>
                <p className="text-sm text-muted-foreground">Amor = Vermelho</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-card p-4 rounded-lg border-2 border-blue-500/50">
              <div className="w-12 h-12 bg-blue-500 rounded-lg shadow-md"></div>
              <div>
                <p className="font-bold text-xl text-foreground">PEACE</p>
                <p className="text-sm text-muted-foreground">Paz = Azul</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-card p-4 rounded-lg border-2 border-yellow-500/50">
              <div className="w-12 h-12 bg-yellow-500 rounded-lg shadow-md"></div>
              <div>
                <p className="font-bold text-xl text-foreground">LIGHT</p>
                <p className="text-sm text-muted-foreground">Luz = Amarelo</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-card p-4 rounded-lg border-2 border-green-500/50">
              <div className="w-12 h-12 bg-green-500 rounded-lg shadow-md"></div>
              <div>
                <p className="font-bold text-xl text-foreground">HOPE</p>
                <p className="text-sm text-muted-foreground">Esperança = Verde</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card p-8 rounded-xl border-2 border-dashed border-primary/30 min-h-[300px]">
          <p className="text-center text-muted-foreground italic text-lg mb-4">
            [Área para desenho/ilustração]
          </p>
          <div className="space-y-3 text-center text-foreground">
            <p className="font-semibold text-lg">Desenho sugerido:</p>
            <p>Um coração grande (LOVE)</p>
            <p>Uma pomba ou um céu tranquilo (PEACE)</p>
            <p>Um sol brilhante ou uma estrela (LIGHT)</p>
            <p>Uma flor nascendo ou um arco-íris (HOPE)</p>
          </div>
        </div>

        <div className="bg-muted p-5 rounded-lg space-y-3">
          <p className="text-base font-bold text-foreground">📝 Instruções detalhadas:</p>
          <ul className="space-y-2 ml-4 text-foreground">
            <li>• Pinte de <strong className="text-red-600">VERMELHO</strong> tudo o que representa <strong>LOVE</strong> (amor)</li>
            <li>• Pinte de <strong className="text-blue-600">AZUL</strong> o que te lembra <strong>PEACE</strong> (paz)</li>
            <li>• Pinte de <strong className="text-yellow-600">AMARELO</strong> o que te lembra <strong>LIGHT</strong> (luz)</li>
            <li>• Pinte de <strong className="text-green-600">VERDE</strong> o que te lembra <strong>HOPE</strong> (esperança)</li>
          </ul>
          <p className="text-sm text-muted-foreground italic mt-3">
            Lembre-se: pense no significado antes de escolher a cor!
          </p>
        </div>
      </div>
    </div>
  );
};

export default ColoringPage;
