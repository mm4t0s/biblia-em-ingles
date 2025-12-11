import { Award, Star, Heart, Sparkles } from "lucide-react";

const CertificatePage = () => {
  return (
    <div className="h-full flex flex-col items-center justify-center px-2 sm:px-4 bg-gradient-to-br from-light/20 via-card to-pink/20 rounded-xl sm:rounded-3xl relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-2 sm:top-4 left-2 sm:left-4 text-light animate-sparkle">
        <Star className="h-4 w-4 sm:h-6 sm:w-6 fill-current" />
      </div>
      <div className="absolute top-2 sm:top-4 right-2 sm:right-4 text-love animate-pulse-slow">
        <Heart className="h-4 w-4 sm:h-6 sm:w-6 fill-current" />
      </div>
      <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 text-heaven animate-float">
        <Star className="h-3 w-3 sm:h-5 sm:w-5 fill-current" />
      </div>
      <div className="absolute bottom-2 sm:bottom-4 right-2 sm:right-4 text-growth animate-sparkle">
        <Sparkles className="h-3 w-3 sm:h-5 sm:w-5" />
      </div>

      <div className="bg-card p-4 sm:p-6 rounded-xl sm:rounded-3xl border-4 border-double border-primary shadow-2xl max-w-sm sm:max-w-lg w-full relative">
        {/* Corner decorations */}
        <div className="absolute -top-2 sm:-top-3 -left-2 sm:-left-3 bg-light text-foreground w-6 h-6 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shadow-lg">
          <Star className="h-3 w-3 sm:h-5 sm:w-5 fill-current" />
        </div>
        <div className="absolute -top-2 sm:-top-3 -right-2 sm:-right-3 bg-love text-primary-foreground w-6 h-6 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shadow-lg">
          <Heart className="h-3 w-3 sm:h-5 sm:w-5 fill-current" />
        </div>
        <div className="absolute -bottom-2 sm:-bottom-3 -left-2 sm:-left-3 bg-heaven text-primary-foreground w-6 h-6 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shadow-lg">
          <Sparkles className="h-3 w-3 sm:h-5 sm:w-5" />
        </div>
        <div className="absolute -bottom-2 sm:-bottom-3 -right-2 sm:-right-3 bg-growth text-primary-foreground w-6 h-6 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shadow-lg">
          <Star className="h-3 w-3 sm:h-5 sm:w-5 fill-current" />
        </div>

        <div className="text-center space-y-2 sm:space-y-4">
          <div className="flex justify-center">
            <div className="bg-gradient-to-r from-primary via-love to-secondary p-2 sm:p-3 rounded-full">
              <Award className="h-8 w-8 sm:h-12 sm:w-12 text-primary-foreground" />
            </div>
          </div>

          <div>
            <h1 className="text-xl sm:text-3xl font-black bg-gradient-to-r from-primary via-love to-secondary text-transparent bg-clip-text">
              CERTIFICATE
            </h1>
            <p className="text-[10px] sm:text-sm text-muted-foreground font-medium">Certificado de Conclusão</p>
          </div>

          <div className="py-1 sm:py-2">
            <p className="text-[10px] sm:text-sm text-foreground">Este certificado é concedido a:</p>
            <div className="border-b-2 border-primary h-6 sm:h-10 mx-4 sm:mx-8 mt-1 sm:mt-2"></div>
          </div>

          <div className="bg-gradient-to-r from-light/20 via-pink/20 to-heaven/20 p-2 sm:p-3 rounded-lg sm:rounded-xl">
            <p className="text-[10px] sm:text-sm text-foreground">
              Por completar com sucesso o material
            </p>
            <p className="text-sm sm:text-lg font-black text-primary mt-0.5 sm:mt-1">
              "Aprendendo Inglês com a Bíblia"
            </p>
          </div>

          <div className="flex justify-center gap-4 sm:gap-6 pt-1 sm:pt-2">
            <div className="text-center">
              <p className="text-[8px] sm:text-[10px] text-muted-foreground">Data</p>
              <div className="border-b border-foreground/30 w-14 sm:w-20 h-3 sm:h-4"></div>
            </div>
            <div className="text-center">
              <p className="text-[8px] sm:text-[10px] text-muted-foreground">Assinatura</p>
              <div className="border-b border-foreground/30 w-14 sm:w-20 h-3 sm:h-4"></div>
            </div>
          </div>

          <div className="flex justify-center gap-0.5 sm:gap-1 pt-1 sm:pt-2">
            {['bg-love', 'bg-orange', 'bg-light', 'bg-growth', 'bg-heaven', 'bg-purple', 'bg-pink'].map((color, i) => (
              <div key={i} className={`${color} w-2 h-2 sm:w-3 sm:h-3 rounded-full animate-pulse`} style={{ animationDelay: `${i * 0.1}s` }}></div>
            ))}
          </div>

          <p className="text-[8px] sm:text-xs text-muted-foreground italic">
            🌟 "Tudo posso naquele que me fortalece" - Fp 4:13 🌟
          </p>
        </div>
      </div>
    </div>
  );
};

export default CertificatePage;