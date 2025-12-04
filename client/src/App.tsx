import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { useAuth } from "./hooks/useAuth";
import Login from "./pages/Login";
import ConsultantDashboard from "./pages/consultant/Dashboard";
import ClientDashboard from "./pages/client/Dashboard";
import { useEffect, useState } from "react";
import { db } from "./services/firebase/config";
import { doc, getDoc } from "firebase/firestore";

function Router() {
  const { user, loading: authLoading } = useAuth();
  const [userProfile, setUserProfile] = useState<'client' | 'consultant' | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);

  useEffect(() => {
    const loadUserProfile = async () => {
      if (!user) {
        setProfileLoading(false);
        return;
      }

      try {
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (userDoc.exists()) {
          setUserProfile(userDoc.data().profile || 'client');
        } else {
          // Default to client if no profile found
          setUserProfile('client');
        }
      } catch (error) {
        console.error('Error loading user profile:', error);
        setUserProfile('client');
      } finally {
        setProfileLoading(false);
      }
    };

    loadUserProfile();
  }, [user]);

  if (authLoading || profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  return (
    <Switch>
      <Route path={"/"}>
        {userProfile === 'consultant' ? <ConsultantDashboard /> : <ClientDashboard />}
      </Route>
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
