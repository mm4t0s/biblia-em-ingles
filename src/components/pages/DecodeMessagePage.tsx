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
    { coded: "✿◆♦  ●☀  ☾◆✦♥", hint: "Deus é amor" },
    { coded: "J♥☀▲☀  ●☀  ☾●✿HT", hint: "Jesus é luz" },
    { coded: "H★✦♥  F★●TH", hint: "Tenha fé" },
  ];

  return (
    <div className="h-full flex flex-col justify-start space-y-2 sm:space-y-3 px-1 sm:px-2 overflow-y-auto">
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <div className="bg-gradient-to-r from-orange to-light p-1.5 sm:p-2 rounded-lg sm:rounded-xl">
          <Key className="h-4 w-4 sm:h-6 sm:w-6 text-foreground" />
        </div>
        <h2 className="text-lg sm:text-2xl font-black bg-gradient-to-r from-orange to-light text-transparent bg-clip-text text-center">
          🔐 Decodifique a Mensagem!
        </h2>
      </div>

      <div className="bg-gradient-to-r from-light/20 to-orange/10 p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 border-light/40">
        <p className="text-[10px] sm:text-sm font-bold text-foreground mb-1.5 sm:mb-2 flex items-center justify-center gap-1 sm:gap-2">
          <Star className="h-3 w-3 sm:h-4 sm:w-4 text-light" />
          Código Secreto:
        </p>
        <div className="grid grid-cols-10 gap-0.5 sm:gap-1">
          {code.map((item, index) => (
            <div key={index} className="bg-card p-1 sm:p-2 rounded-lg text-center border border-primary/20">
              <p className="text-sm sm:text-lg">{item.symbol}</p>
              <p className="text-[8px] sm:text-xs font-bold text-foreground">{item.letter}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2 sm:space-y-3 flex-1">
        {messages.map((msg, index) => (
          <div key={index} className="bg-card p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 border-dashed border-primary/30">
            <div className="flex items-center justify-center gap-1 sm:gap-2 mb-1 sm:mb-2">
              <span className="bg-primary text-primary-foreground w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center font-bold text-[10px] sm:text-sm">
                {index + 1}
              </span>
              <p className="text-[9px] sm:text-xs text-muted-foreground italic">({msg.hint})</p>
            </div>
            <div className="bg-muted/50 p-2 sm:p-3 rounded-lg mb-1.5 sm:mb-2">
              <p className="text-base sm:text-xl text-center font-bold tracking-widest">{msg.coded}</p>
            </div>
            <div className="flex items-center justify-center gap-1 sm:gap-2">
              <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
              <p className="text-[10px] sm:text-sm font-bold text-foreground">Resposta:</p>
            </div>
            <div className="border-b-2 border-dashed border-primary/40 h-5 sm:h-8 mt-1"></div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-purple/20 to-pink/10 p-1.5 sm:p-2 rounded-lg sm:rounded-xl">
        <p className="text-[8px] sm:text-xs text-foreground text-center">
          🕵️ Use o código acima para descobrir cada letra!
        </p>
      </div>
    </div>
  );
};

export default DecodeMessagePage;