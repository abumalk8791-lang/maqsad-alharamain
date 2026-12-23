import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Router, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import KeywordPage from "./pages/KeywordPage";
import HotelsPage from "./pages/HotelsPage";
import HotelPage from "./pages/HotelPage";
import ContactPage from "./pages/ContactPage";
import { KEYWORD_PAGES } from "./data/keyword-pages";


function Routes() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      {Object.values(KEYWORD_PAGES).map((p) => (
        <Route key={p.slug} path={`/${p.slug}`}>
          {() => <KeywordPage page={p} />}
        </Route>
      ))}
      <Route path={"/hotels"} component={HotelsPage} />
      <Route path={"/hotels/:slug"}>
        {(params) => <HotelPage slug={params.slug} />}
      </Route>
      <Route path={"/contact"} component={ContactPage} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App({ ssrPath }: { ssrPath?: string }) {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router ssrPath={ssrPath}>
            <Routes />
          </Router>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
