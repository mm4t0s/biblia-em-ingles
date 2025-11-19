import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Printer } from "lucide-react";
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

  const pages = [
    <CoverPage key="cover" />,
    <OrientationPage key="orientation" />,
    <VocabularyQuizPage key="vocab-quiz" />,
    <CompleteSentencesPage key="complete" />,
    <StoryPage key="story" />,
    <ColoringPage key="coloring" />,
    <ConnectionReflectionPage key="connection" />,
    <TraceCreatePage key="trace-create" />,
    <WordSearchPage key="word-search" />,
    <FamilyChallengePage key="family" />,
  ];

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

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            <Button
              onClick={prevPage}
              disabled={currentPage === 0}
              variant="outline"
              size="icon"
              className="rounded-full"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm text-muted-foreground">
              Página {currentPage + 1} de {pages.length}
            </span>
            <Button
              onClick={nextPage}
              disabled={currentPage === pages.length - 1}
              variant="outline"
              size="icon"
              className="rounded-full"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <Button onClick={handlePrint} variant="outline" className="gap-2">
            <Printer className="h-4 w-4" />
            Imprimir
          </Button>
        </div>

        <Card className="shadow-[var(--shadow-soft)] overflow-hidden print:shadow-none print:border-0">
          <div className="aspect-[210/297] bg-card p-12 print:p-8">
            {pages[currentPage]}
          </div>
        </Card>
      </div>

      <style>{`
        @media print {
          body {
            margin: 0;
            padding: 0;
          }
          .print\\:hidden {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Index;
