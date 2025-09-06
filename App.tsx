
import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ProjectCard } from './components/ProjectCard';
import { getProjects } from './services/firebaseService';
import type { FirebaseProject } from './types';

const App: React.FC = () => {
  const [projects, setProjects] = useState<FirebaseProject[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const data = await getProjects();
        setProjects(data);
      } catch (err) {
        setError('Failed to fetch project data.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <div className="bg-firebase-dark min-h-screen text-firebase-text font-sans flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-white">Dashboard</h1>
            <p className="text-firebase-text-secondary mt-1">
              Overview of your Firebase projects and their performance.
            </p>
          </div>

          {loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, index) => (
                 <div key={index} className="bg-firebase-card p-5 rounded-xl shadow-lg animate-pulse">
                    <div className="h-6 bg-gray-600 rounded w-3/4 mb-4"></div>
                    <div className="h-4 bg-gray-600 rounded w-1/2 mb-6"></div>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <div className="h-4 bg-gray-600 rounded w-1/3"></div>
                            <div className="h-4 bg-gray-600 rounded w-1/4"></div>
                        </div>
                         <div className="flex justify-between items-center">
                            <div className="h-4 bg-gray-600 rounded w-1/3"></div>
                            <div className="h-4 bg-gray-600 rounded w-1/4"></div>
                        </div>
                    </div>
                    <div className="h-24 bg-gray-700 rounded mt-6"></div>
                 </div>
              ))}
            </div>
          )}

          {error && <div className="text-center text-red-400 p-8 bg-firebase-card rounded-lg">{error}</div>}

          {!loading && !error && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
