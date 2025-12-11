import { Award, Star, Heart, Sparkles } from "lucide-react";

const CertificatePage = () => {
  return (
    <div className="h-full flex flex-col items-center justify-center px-4 bg-gradient-to-br from-light/20 via-card to-pink/20 rounded-3xl relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-4 left-4 text-light animate-sparkle">
        <Star className="h-6 w-6 fill-current" />
      </div>
      <div className="absolute top-4 right-4 text-love animate-pulse-slow">
        <Heart className="h-6 w-6 fill-current" />
      </div>
      <div className="absolute bottom-4 left-4 text-heaven animate-float">
        <Star className="h-5 w-5 fill-current" />
      </div>
      <div className="absolute bottom-4 right-4 text-growth animate-sparkle">
        <Sparkles className="h-5 w-5" />
      </div>

      <div className="bg-card p-6 rounded-3xl border-4 border-double border-primary shadow-2xl max-w-lg w-full relative">
        {/* Corner decorations */}
        <div className="absolute -top-3 -left-3 bg-light text-foreground w-10 h-10 rounded-full flex items-center justify-center shadow-lg">
          <Star className="h-5 w-5 fill-current" />
        </div>
        <div className="absolute -top-3 -right-3 bg-love text-primary-foreground w-10 h-10 rounded-full flex items-center justify-center shadow-lg">
          <Heart className="h-5 w-5 fill-current" />
        </div>
        <div className="absolute -bottom-3 -left-3 bg-heaven text-primary-foreground w-10 h-10 rounded-full flex items-center justify-center shadow-lg">
          <Sparkles className="h-5 w-5" />
        </div>
        <div className="absolute -bottom-3 -right-3 bg-growth text-primary-foreground w-10 h-10 rounded-full flex items-center justify-center shadow-lg">
          <Star className="h-5 w-5 fill-current" />
        </div>

        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="bg-gradient-to-r from-primary via-love to-secondary p-3 rounded-full">
              <Award className="h-12 w-12 text-primary-foreground" />
            </div>
          </div>

          <div>
            <h1 className="text-3xl font-black bg-gradient-to-r from-primary via-love to-secondary text-transparent bg-clip-text">
              CERTIFICATE
            </h1>
            <p className="text-sm text-muted-foreground font-medium">Certificado de Conclusão</p>
          </div>

          <div className="py-2">
            <p className="text-sm text-foreground">Este certificado é concedido a:</p>
            <div className="border-b-2 border-primary h-10 mx-8 mt-2"></div>
          </div>

          <div className="bg-gradient-to-r from-light/20 via-pink/20 to-heaven/20 p-3 rounded-xl">
            <p className="text-sm text-foreground">
              Por completar com sucesso o material
            </p>
            <p className="text-lg font-black text-primary mt-1">
              "Aprendendo Inglês com a Bíblia"
            </p>
          </div>

          <div className="flex justify-center gap-6 pt-2">
            <div className="text-center">
              <p className="text-[10px] text-muted-foreground">Data</p>
              <div className="border-b border-foreground/30 w-20 h-4"></div>
            </div>
            <div className="text-center">
              <p className="text-[10px] text-muted-foreground">Assinatura</p>
              <div className="border-b border-foreground/30 w-20 h-4"></div>
            </div>
          </div>

          <div className="flex justify-center gap-1 pt-2">
            {['bg-love', 'bg-orange', 'bg-light', 'bg-growth', 'bg-heaven', 'bg-purple', 'bg-pink'].map((color, i) => (
              <div key={i} className={`${color} w-3 h-3 rounded-full animate-pulse`} style={{ animationDelay: `${i * 0.1}s` }}></div>
            ))}
          </div>

          <p className="text-xs text-muted-foreground italic">
            🌟 "Tudo posso naquele que me fortalece" - Filipenses 4:13 🌟
          </p>
        </div>
      </div>
    </div>
  );
};

export default CertificatePage;