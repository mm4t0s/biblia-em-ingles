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

const Index = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const printRef = useRef<HTMLDivElement>(null);

  const pages = [
    { component: <CoverPage key="cover" />, isActivity: false },
    { component: <OrientationPage key="orientation" />, isActivity: false },
    { component: <VocabularyQuizPage key="vocab-quiz" />, isActivity: true },
    { component: <CompleteSentencesPage key="complete" />, isActivity: true },
    { component: <StoryPage key="story" />, isActivity: true },
    { component: <ColoringPage key="coloring" />, isActivity: true },
    { component: <ConnectionReflectionPage key="connection" />, isActivity: true },
    { component: <TraceCreatePage key="trace-create" />, isActivity: true },
    { component: <WordSearchPage key="word-search" />, isActivity: true },
    { component: <FamilyChallengePage key="family" />, isActivity: true },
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
    <div className="min-h-screen bg-gradient-to-br from-pink/10 via-background to-heaven/10 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            <Button
              onClick={prevPage}
              disabled={currentPage === 0}
              variant="outline"
              size="icon"
              className="rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-all duration-300 border-2 border-primary/30"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm font-medium text-foreground bg-card px-4 py-2 rounded-full border-2 border-primary/20">
              ✨ Página {currentPage + 1} de {pages.length}
            </span>
            <Button
              onClick={nextPage}
              disabled={currentPage === pages.length - 1}
              variant="outline"
              size="icon"
              className="rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-all duration-300 border-2 border-primary/30"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <Button 
            onClick={handleDownloadAll} 
            className="gap-2 bg-gradient-to-r from-primary via-accent to-secondary text-primary-foreground hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl rounded-full px-6"
          >
            <Download className="h-4 w-4" />
            <Sparkles className="h-3 w-3" />
            Baixar Atividades
          </Button>
        </div>

        {/* Preview visible */}
        <Card className="shadow-[var(--shadow-playful)] overflow-hidden print:hidden border-4 border-primary/20 rounded-2xl">
          <div className="aspect-[210/297] bg-card p-8 overflow-y-auto">
            {pages[currentPage].component}
          </div>
        </Card>

        {/* Print version - all activity pages */}
        <div className="hidden print:block" ref={printRef}>
          {activityPages.map((page, index) => (
            <div 
              key={index} 
              className="print-page w-full h-[297mm] bg-card p-8 overflow-hidden"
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