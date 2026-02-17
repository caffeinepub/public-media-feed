import { useState } from 'react';
import FeedView from './components/FeedView';
import OwnerPostComposer from './components/OwnerPostComposer';
import { useAdminToken } from './hooks/useAdminToken';
import { Button } from './components/ui/button';
import { PlusCircle, Home } from 'lucide-react';
import { SiCoffeescript } from 'react-icons/si';

export default function App() {
  const [view, setView] = useState<'feed' | 'post'>('feed');
  const { hasToken } = useAdminToken();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="/assets/generated/app-logo.dim_512x512.png" 
              alt="Feed Logo" 
              className="w-10 h-10 rounded-xl"
            />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Public Feed
            </h1>
          </div>
          
          {hasToken && (
            <nav className="flex gap-2">
              <Button
                variant={view === 'feed' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setView('feed')}
                className="rounded-full"
              >
                <Home className="w-4 h-4 mr-2" />
                Feed
              </Button>
              <Button
                variant={view === 'post' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setView('post')}
                className="rounded-full"
              >
                <PlusCircle className="w-4 h-4 mr-2" />
                Post
              </Button>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-20">
        {view === 'feed' ? <FeedView /> : <OwnerPostComposer />}
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-card/80 backdrop-blur-lg border-t border-border py-3">
        <div className="max-w-4xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p className="flex items-center justify-center gap-2">
            © {new Date().getFullYear()} · Built with{' '}
            <SiCoffeescript className="w-4 h-4 text-primary" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.hostname : 'public-feed'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

