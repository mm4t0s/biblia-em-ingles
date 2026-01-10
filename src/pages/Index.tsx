import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Download, Sparkles } from "lucide-react";
import Capa from "@/components/pages/01-Capa";
import OrientationPage from "@/components/pages/02-Orientacao";
import VocabularyQuizPage from "@/components/pages/03-Vocabulario";
import CompleteSentencesPage from "@/components/pages/04-Complete";
import StoryPage from "@/components/pages/05-Historia";
import ColoringPage from "@/components/pages/06-Colorir";
import ConnectionReflectionPage from "@/components/pages/07-Ligacao";
import TraceCreatePage from "@/components/pages/08-Trace";
import WordSearchPage from "@/components/pages/09-CacaPalavras";
import FamilyChallengePage from "@/components/pages/10-Desafio";
import CrosswordPage from "@/components/pages/11-Cruzadinha";
import OppositesPage from "@/components/pages/12-Opostos";
import BibleVersesPage from "@/components/pages/13-Versiculos";
import MemoryGamePage from "@/components/pages/14-Memoria";
import DecodeMessagePage from "@/components/pages/15-Decodifique";
import DrawAndLabelPage from "@/components/pages/16-Desenhe";
import BibleCharactersPage from "@/components/pages/17-Personagens";
import DaysOfWeekPage from "@/components/pages/18-Dias";
import NumbersPage from "@/components/pages/19-Numeros";
import CertificatePage from "@/components/pages/20-Certificado";

const Index = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const printRef = useRef<HTMLDivElement>(null);

  const miniNavRef = useRef(null);
  const miniItemRefs = useRef([]);

  useEffect(() => {
  const container = miniNavRef.current;
  const el = miniItemRefs.current[currentPage];
  if (!container || !el) return;

  const containerRect = container.getBoundingClientRect();
  const elRect = el.getBoundingClientRect();

  // posição do centro do item (relativa ao container)
  const elCenter =
    elRect.left - containerRect.left + elRect.width / 2;

  // onde está o centro visível do container
  const containerCenter = containerRect.width / 2;

  // quanto precisa deslocar para deixar o item no centro
  const delta = elCenter - containerCenter;

  container.scrollBy({ left: delta, behavior: "smooth" });
}, [currentPage]);

  const pages = [
    { component: <Capa key="capa" />, isActivity: true, title: "Capa" },
    { component: <OrientationPage key="orientation" />, isActivity: false, title: "Orientação" },
    { component: <VocabularyQuizPage key="vocab-quiz" />, isActivity: true, title: "Vocabulário" },
    { component: <CompleteSentencesPage key="complete" />, isActivity: true, title: "Complete" },
    { component: <StoryPage key="story" />, isActivity: true, title: "História" },
    { component: <ColoringPage key="coloring" />, isActivity: true, title: "Colorir" },
    { component: <ConnectionReflectionPage key="connection" />, isActivity: true, title: "Ligação" },
    { component: <TraceCreatePage key="trace-create" />, isActivity: true, title: "Trace" },
    { component: <WordSearchPage key="word-search" />, isActivity: true, title: "Caça-palavras" },
    { component: <FamilyChallengePage key="family" />, isActivity: true, title: "Desafio" },
    { component: <CrosswordPage key="crossword" />, isActivity: true, title: "Cruzadinha" },
    { component: <OppositesPage key="opposites" />, isActivity: true, title: "Opostos" },
    { component: <BibleVersesPage key="bible-verses" />, isActivity: true, title: "Versículos" },
    { component: <MemoryGamePage key="memory-game" />, isActivity: true, title: "Memória" },
    { component: <DecodeMessagePage key="decode" />, isActivity: true, title: "Decodifique" },
    { component: <DrawAndLabelPage key="draw" />, isActivity: true, title: "Desenhe" },
    { component: <BibleCharactersPage key="characters" />, isActivity: true, title: "Personagens" },
    { component: <DaysOfWeekPage key="days" />, isActivity: true, title: "Dias" },
    { component: <NumbersPage key="numbers" />, isActivity: true, title: "Números" },
    { component: <CertificatePage key="certificate" />, isActivity: true, title: "Certificado" },
  ];

  const printPages = [
    { component: <Capa key="capaPrint" />, isActivity: true, title: "Capa" },
    { component: <OrientationPage key="orientationPrint" />, isActivity: false, title: "Orientação" },
    { component: <VocabularyQuizPage key="vocab-quizPrint" />, isActivity: true, title: "Vocabulário" },
    { component: <CompleteSentencesPage key="completePrint" />, isActivity: true, title: "Complete" },
    { component: <StoryPage key="storyPrint" />, isActivity: true, title: "História" },
    { component: <ColoringPage key="coloringPrint" />, isActivity: true, title: "Colorir" },
    { component: <ConnectionReflectionPage key="connectionPrint" />, isActivity: true, title: "Ligação" },
    { component: <TraceCreatePage key="trace-createPrint" />, isActivity: true, title: "Trace" },
    { component: <WordSearchPage key="word-searchPrint" />, isActivity: true, title: "Caça-palavras" },
    { component: <FamilyChallengePage key="familyPrint" />, isActivity: true, title: "Desafio" },
    { component: <CrosswordPage key="crosswordPrint" />, isActivity: true, title: "Cruzadinha" },
    { component: <OppositesPage key="oppositesPrint" />, isActivity: true, title: "Opostos" },
    { component: <BibleVersesPage key="bible-versesPrint" />, isActivity: true, title: "Versículos" },
    { component: <MemoryGamePage key="memory-gamePrint" />, isActivity: true, title: "Memória" },
    { component: <DecodeMessagePage key="decodePrint" />, isActivity: true, title: "Decodifique" },
    { component: <DrawAndLabelPage key="drawPrint" />, isActivity: true, title: "Desenhe" },
    { component: <BibleCharactersPage key="charactersPrint" />, isActivity: true, title: "Personagens" },
    { component: <DaysOfWeekPage key="daysPrint" />, isActivity: true, title: "Dias" },
    { component: <NumbersPage key="numbersPrint" />, isActivity: true, title: "Números" },
    { component: <CertificatePage key="certificatePrint" />, isActivity: true, title: "Certificado" },
  ];

  const activityPages = pages.filter(p => p.isActivity);

  const nextPage = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleDownloadAll = () => {
    window.print();
  };

  return (
    <div className="min-h-screen landscape:min-h-[100dvh] landscape:h-full flex flex-col bg-gradient-to-br from-pink/10 via-background to-heaven/10 py-10 px-2 sm:px-4">
      {/* ✅ permite o conteúdo crescer/encolher dentro do viewport */}
      <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col">
        
        {/* Top area (não rola) */}
        <div className="mb-3 select-none flex flex-col gap-4 print:hidden">
          {/* Top navigation */}
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <div className="flex items-center gap-1 sm:gap-2">
              <Button
                onClick={prevPage}
                disabled={currentPage === 0}
                variant="outline"
                size="icon"
                className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-all duration-300 border-2 border-primary/30"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>

              <span className="text-xs sm:text-sm font-medium text-foreground bg-card px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border-2 border-primary/20 whitespace-nowrap">
                ✨ {currentPage + 1} / {pages.length}
              </span>

              <Button
                onClick={nextPage}
                disabled={currentPage === pages.length - 1}
                variant="outline"
                size="icon"
                className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-all duration-300 border-2 border-primary/30"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            <Button
              onClick={handleDownloadAll}
              className="h-8 sm:h-10 gap-1 sm:gap-2 bg-gradient-to-r from-primary via-accent to-secondary text-primary-foreground hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl rounded-full px-3 sm:px-6 text-xs sm:text-sm"
            >
              <Download className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="inline">Baixar</span>{/*{activityPages.length}*/}
            </Button>
          </div>

          {/* Mini navigation - scrollable and auto-centers active item */}
          <div
            ref={miniNavRef}
            className="overflow-x-auto pb-1 scroll-smooth"
            style={{
              WebkitOverflowScrolling: "touch",
              scrollbarWidth: "none", // Firefox
            }}
          >
            {/* esconde scrollbar (Chrome/Safari) */}
            <style>{`
              .hide-scrollbar::-webkit-scrollbar{display:none}
            `}</style>

            <div className="hide-scrollbar text-sm sm:text-base flex gap-1 min-w-max px-2 justify-center">
              {pages.map((page, index) => (
                <button
                  key={index}
                  ref={(el) => (miniItemRefs.current[index] = el)}
                  onClick={() => setCurrentPage(index)}
                  className={`px-2 py-1 rounded-full transition-all whitespace-nowrap ${
                    currentPage === index
                      ? "bg-primary text-primary-foreground font-bold"
                      : "bg-card border border-primary/20 text-foreground hover:bg-primary/10"
                  }`}
                >
                  {page.title}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ✅ Preview ocupa o restante da altura */}
        <Card className="shadow-[var(--shadow-playful)] overflow-hidden print:hidden border-2 sm:border-4 border-primary/20 rounded-xl sm:rounded-2xl flex flex-1 flex-col">
          {/* ✅ scroll só aqui dentro */}
          <div className="flex-1 flex flex-col bg-card p-3 sm:p-6 overflow-y-auto">
            {pages[currentPage].component}
          </div>
        </Card>

       {/* Print version - all activity pages */}
        <div className="hidden print:block" ref={printRef} data-print-root>
          {activityPages
            .filter((p) => !!p?.component)
            .map((page, index) => (
              <section
                key={page.component.key}
                className={`print-page ${index === activityPages.length - 1 ? 'last-page' : ''}`}
              >
                <div className="print-content-wrapper">
                  {page.component}
                </div>
              </section>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Index;