import { useState, useEffect } from 'react';
import { AuthPage } from './components/AuthPage';
import { VentingPage } from './components/VentingPage';
import { EntriesPage } from './components/EntriesPage';
import { SettingsPage } from './components/SettingsPage';
import { BottomNav } from './components/BottomNav';

export type Page = 'venting' | 'entries' | 'settings';

export interface Entry {
  id: string;
    content: string;
      timestamp: string;
        mood?: 'peaceful' | 'anxious' | 'sad' | 'grateful' | 'confused';
        }

        export default function App() {
          const [isAuthenticated, setIsAuthenticated] = useState(false);
            const [currentPage, setCurrentPage] = useState<Page>('venting');
              const [username, setUsername] = useState('');
                
                  const [entries, setEntries] = useState<Entry[]>([]);

                    useEffect(() => {
                        const currentUser = localStorage.getItem('sarahni_current_user');
                            if (currentUser) {
                                  setUsername(currentUser);
                                        setIsAuthenticated(true);
                                              loadEntries(currentUser);
                                                  }
                                                    }, []);

                                                      const loadEntries = (user: string) => {
                                                          const saved = localStorage.getItem(`sarahni_entries_${user}`);
                                                              if (saved) {
                                                                    setEntries(JSON.parse(saved));
                                                                        }
                                                                          };

                                                                            const saveEntries = (newEntries: Entry[]) => {
                                                                                setEntries(newEntries);
                                                                                    localStorage.setItem(`sarahni_entries_${username}`, JSON.stringify(newEntries));
                                                                                      };

                                                                                        const handleLogin = (user: string) => {
                                                                                            setUsername(user);
                                                                                                setIsAuthenticated(true);
                                                                                                    loadEntries(user);
                                                                                                      };

                                                                                                        const handleLogout = () => {
                                                                                                            localStorage.removeItem('sarahni_current_user');
                                                                                                                setIsAuthenticated(false);
                                                                                                                    setUsername('');
                                                                                                                        setEntries([]);
                                                                                                                            setCurrentPage('venting');
                                                                                                                              };

                                                                                                                                const handleAddEntry = (content: string, mood?: Entry['mood']) => {
                                                                                                                                    const newEntry: Entry = {
                                                                                                                                          id: Date.now().toString(),
                                                                                                                                                content,
                                                                                                                                                      timestamp: new Date().toISOString(),
                                                                                                                                                            mood,
                                                                                                                                                                };
                                                                                                                                                                    const updated = [newEntry, ...entries];
                                                                                                                                                                        saveEntries(updated);
                                                                                                                                                                          };

                                                                                                                                                                            const handleDeleteEntry = (id: string) => {
                                                                                                                                                                                const updated = entries.filter(e => e.id !== id);
                                                                                                                                                                                    saveEntries(updated);
                                                                                                                                                                                      };

                                                                                                                                                                                        if (!isAuthenticated) {
                                                                                                                                                                                            return <AuthPage onLogin={handleLogin} />;
                                                                                                                                                                                              }

                                                                                                                                                                                                return (
                                                                                                                                                                                                    <div className="min-h-screen bg-[#1A1A1F] flex flex-col">
                                                                                                                                                                                                          <main className="flex-1 pb-20 overflow-auto">
                                                                                                                                                                                                                  {currentPage === 'venting' && (
                                                                                                                                                                                                                            <VentingPage onAddEntry={handleAddEntry} />
                                                                                                                                                                                                                                    )}
                                                                                                                                                                                                                                            {currentPage === 'entries' && (
                                                                                                                                                                                                                                                      <EntriesPage 
                                                                                                                                                                                                                                                                  entries={entries} 
                                                                                                                                                                                                                                                                              onDeleteEntry={handleDeleteEntry}
                                                                                                                                                                                                                                                                                        />
                                                                                                                                                                                                                                                                                                )}
                                                                                                                                                                                                                                                                                                        {currentPage === 'settings' && (
                                                                                                                                                                                                                                                                                                                  <SettingsPage 
                                                                                                                                                                                                                                                                                                                              username={username}
                                                                                                                                                                                                                                                                                                                                          onLogout={handleLogout}
                                                                                                                                                                                                                                                                                                                                                    />
                                                                                                                                                                                                                                                                                                                                                            )}
                                                                                                                                                                                                                                                                                                                                                                  </main>

                                                                                                                                                                                                                                                                                                                                                                        <BottomNav 
                                                                                                                                                                                                                                                                                                                                                                                currentPage={currentPage}
                                                                                                                                                                                                                                                                                                                                                                                        onNavigate={setCurrentPage}
                                                                                                                                                                                                                                                                                                                                                                                              />
                                                                                                                                                                                                                                                                                                                                                                                                  </div>
                                                                                                                                                                                                                                                                                                                                                                                                    );
                                                                                                                                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                                                                                                                                    