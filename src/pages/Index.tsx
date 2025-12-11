import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Download, Sparkles } from "lucide-react";
import CoverPage from "@/components/pages/CoverPage";
import OrientationPage from "@/components/pages/OrientationPage";
import VocabularyQuizPage from "@/components/pages/VocabularyQuizPage";
import CompleteSentencesPage from "@/components/pages/CompleteSentencesPage";
import StoryPage from "@/components/pages/StoryPage";
import ColoringPage from "@/components/pages/ColoringPage";
import ConnectionReflectionPage from "@/components/pages/ConnectionReflectionPage";
import TraceCreatePage from "@/components/pages/TraceCreatePage";
import WordSearchPage from "@/components/pages/WordSearchPage";
import FamilyChallengePage from "@/components/pages/FamilyChallengePage";
import CrosswordPage from "@/components/pages/CrosswordPage";
import OppositesPage from "@/components/pages/OppositesPage";
import BibleVersesPage from "@/components/pages/BibleVersesPage";
import MemoryGamePage from "@/components/pages/MemoryGamePage";
import DecodeMessagePage from "@/components/pages/DecodeMessagePage";
import DrawAndLabelPage from "@/components/pages/DrawAndLabelPage";
import BibleCharactersPage from "@/components/pages/BibleCharactersPage";
import DaysOfWeekPage from "@/components/pages/DaysOfWeekPage";
import NumbersPage from "@/components/pages/NumbersPage";
import CertificatePage from "@/components/pages/CertificatePage";

const Index = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const printRef = useRef<HTMLDivElement>(null);

  const pages = [
    { component: <CoverPage key="cover" />, isActivity: false, title: "Capa" },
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
    <div className="min-h-screen bg-gradient-to-br from-pink/10 via-background to-heaven/10 py-3 px-2 sm:px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-3 flex flex-col gap-2 print:hidden">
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
              <Sparkles className="h-3 w-3 hidden sm:block" />
              <span className="hidden xs:inline">Baixar</span> ({activityPages.length})
            </Button>
          </div>

          {/* Mini navigation - scrollable on mobile */}
          <div className="overflow-x-auto pb-1">
            <div className="flex gap-1 justify-center min-w-max px-2">
              {pages.map((page, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPage(index)}
                  className={`text-[9px] sm:text-[10px] px-2 py-1 rounded-full transition-all whitespace-nowrap ${
                    currentPage === index 
                      ? 'bg-primary text-primary-foreground font-bold' 
                      : page.isActivity 
                        ? 'bg-card border border-primary/20 text-foreground hover:bg-primary/10'
                        : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  {page.title}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Preview visible */}
        <Card className="shadow-[var(--shadow-playful)] overflow-hidden print:hidden border-2 sm:border-4 border-primary/20 rounded-xl sm:rounded-2xl">
          <div className="aspect-[210/297] bg-card p-3 sm:p-6 overflow-y-auto">
            {pages[currentPage].component}
          </div>
        </Card>

        {/* Print version - all activity pages */}
        <div className="hidden print:block" ref={printRef}>
          {activityPages.map((page, index) => (
            <div 
              key={index} 
              className="print-page w-full h-[297mm] bg-card p-6 overflow-hidden"
            >
              {page.component}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Index;