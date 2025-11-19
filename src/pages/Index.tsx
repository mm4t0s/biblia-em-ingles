import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Printer } from "lucide-react";
import CoverPage from "@/components/pages/CoverPage";
import HowToUsePage from "@/components/pages/HowToUsePage";
import VocabularyPage1 from "@/components/pages/VocabularyPage1";
import VocabularyPage2 from "@/components/pages/VocabularyPage2";
import VersesPage from "@/components/pages/VersesPage";
import TracePage from "@/components/pages/TracePage";
import GamePage from "@/components/pages/GamePage";
import ChallengePage from "@/components/pages/ChallengePage";

const Index = () => {
  const [currentPage, setCurrentPage] = useState(0);

  const pages = [
    <CoverPage key="cover" />,
    <HowToUsePage key="howto" />,
    <VocabularyPage1 key="vocab1" />,
    <VocabularyPage2 key="vocab2" />,
    <VersesPage key="verses" />,
    <TracePage key="trace" />,
    <GamePage key="game" />,
    <ChallengePage key="challenge" />,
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
