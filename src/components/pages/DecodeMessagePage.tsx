import { Key, Sparkles, Star } from "lucide-react";

const DecodeMessagePage = () => {
  const code = [
    { letter: "A", symbol: "★" },
    { letter: "E", symbol: "♥" },
    { letter: "I", symbol: "●" },
    { letter: "O", symbol: "◆" },
    { letter: "U", symbol: "▲" },
    { letter: "S", symbol: "☀" },
    { letter: "L", symbol: "☾" },
    { letter: "G", symbol: "✿" },
    { letter: "D", symbol: "♦" },
    { letter: "V", symbol: "✦" },
  ];

  const messages = [
    { coded: "✿◆♦  ●☀  ☾◆✦♥", answer: "GOD IS LOVE", hint: "Deus é amor" },
    { coded: "J♥☀▲☀  ●☀  ☾●✿HT", answer: "JESUS IS LIGHT", hint: "Jesus é luz" },
    { coded: "H★✦♥  F★●TH", answer: "HAVE FAITH", hint: "Tenha fé" },
  ];

  return (
    <div className="h-full flex flex-col justify-start space-y-3 px-2 overflow-y-auto">
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-r from-orange to-light p-2 rounded-xl">
          <Key className="h-6 w-6 text-foreground" />
        </div>
        <h2 className="text-2xl font-black bg-gradient-to-r from-orange to-light text-transparent bg-clip-text">
          🔐 Decodifique a Mensagem!
        </h2>
      </div>

      <div className="bg-gradient-to-r from-light/20 to-orange/10 p-3 rounded-xl border-2 border-light/40">
        <p className="text-sm font-bold text-foreground mb-2 flex items-center gap-2">
          <Star className="h-4 w-4 text-light" />
          Código Secreto:
        </p>
        <div className="grid grid-cols-10 gap-1">
          {code.map((item, index) => (
            <div key={index} className="bg-card p-2 rounded-lg text-center border border-primary/20">
              <p className="text-lg">{item.symbol}</p>
              <p className="text-xs font-bold text-foreground">{item.letter}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {messages.map((msg, index) => (
          <div key={index} className="bg-card p-3 rounded-xl border-2 border-dashed border-primary/30">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center font-bold text-sm">
                {index + 1}
              </span>
              <p className="text-xs text-muted-foreground italic">({msg.hint})</p>
            </div>
            <div className="bg-muted/50 p-3 rounded-lg mb-2">
              <p className="text-xl text-center font-bold tracking-widest">{msg.coded}</p>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <p className="text-sm font-bold text-foreground">Resposta:</p>
            </div>
            <div className="border-b-2 border-dashed border-primary/40 h-8 mt-1"></div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-purple/20 to-pink/10 p-2 rounded-xl">
        <p className="text-xs text-foreground text-center">
          🕵️ Dica: Use o código acima para descobrir cada letra da mensagem secreta!
        </p>
      </div>
    </div>
  );
};

export default DecodeMessagePage;