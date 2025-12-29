import { useEffect, useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Achievements from "./pages/Achievements";

const queryClient = new QueryClient();

const LoadingScreen = () => {
  const greetings = [
    "Hello",
    "Namaste",
    "Hola",
    "Bonjour",
    "Ciao",
    "Konnichiwa",
    "Annyeong",
    "Salam",
    "Guten Tag",
    "Olá",
    "Merhaba",
  ];

  const [greetingIndex, setGreetingIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setGreetingIndex((prev) => (prev + 1) % greetings.length);
    }, 900);

    return () => clearInterval(interval);
  }, [greetings.length]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background text-foreground">
      <div className="relative flex flex-col items-center gap-4 rounded-3xl border border-border/60 bg-background/80 px-10 py-8 shadow-lg">
        <div className="relative h-10 w-10">
          <div className="absolute inset-0 rounded-full border-2 border-muted/60 border-t-primary animate-spin" />
          <div className="absolute inset-2 rounded-full bg-background" />
        </div>
        <div className="space-y-1 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">
            {greetings[greetingIndex]}
          </p>
          <p className="text-sm font-medium">Welcome to Ansh Dev World</p>
          <p className="text-xs text-muted-foreground">Composing your portfolio experience…</p>
        </div>
      </div>
    </div>
  );
};

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        {isLoading ? (
          <LoadingScreen />
        ) : (
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/achievements" element={<Achievements />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        )}
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
