import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Settings from "./pages/Settings";
import Attendees from "./pages/Attendees";
import Logs from "./pages/Logs";
import ImportedAttendees from "./pages/ImportedAttendees";
import IntegrationResults from "./pages/IntegrationResults";
import Events from "./pages/Events";
import { useAuth } from "@/_core/hooks/useAuth";
import { Loader2 } from "lucide-react";

function Navigation() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) return null;

  return (
    <nav className="border-b border-border bg-card sticky top-0 z-50">
      <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <a href="/" className="text-lg font-bold text-foreground hover:text-accent transition-colors">
            Even3 Integration
          </a>
          <div className="hidden md:flex items-center gap-6">
            <a href="/attendees" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Participantes
            </a>
            <a href="/imported-attendees" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Inscritos
            </a>
            <a href="/events" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Eventos
            </a>
            <a href="/integration-results" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Resultados
            </a>
            <a href="/logs" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Logs
            </a>
            <a href="/settings" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Configurações
            </a>
          </div>
        </div>

        <div className="text-sm text-muted-foreground">
          {user?.name || user?.email}
        </div>
      </div>
    </nav>
  );
}

function Router() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <>
      <Navigation />
      <Switch>
        <Route path={"/"} component={Home} />
        {isAuthenticated && (
          <>
            <Route path={"/attendees"} component={Attendees} />
            <Route path={"/imported-attendees"} component={ImportedAttendees} />
            <Route path={"/events"} component={Events} />
            <Route path={"/integration-results"} component={IntegrationResults} />
            <Route path={"/logs"} component={Logs} />
            <Route path={"/settings"} component={Settings} />
          </>
        )}
        <Route path={"/404"} component={NotFound} />
        {/* Final fallback route */}
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
