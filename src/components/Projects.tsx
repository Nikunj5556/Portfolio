import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, Maximize2, Loader2, Globe, Monitor, ShieldAlert, Share2 } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  features: string[];
  url: string;
  image: string;
  tags: string[];
}

const projects: Project[] = [
  {
    id: 'neurodesk',
    title: 'NeuroDesk AI – All-in-One AI Workspace',
    description: 'A powerful AI platform combining chat, resume builder, content generation, and business tools into a single dashboard.',
    features: [
      'AI chat with multiple modes',
      'Resume builder with PDF export',
      'Content & email generation tools',
      'Usage limits and authentication system',
    ],
    url: 'https://g54rzhjpdq.us-east-1.awsapprunner.com/',
    image: 'https://picsum.photos/seed/neuro/800/600',
    tags: ['AI', 'SaaS', 'React'],
  },
  {
    id: 'slotify',
    title: 'Slotify – Appointment Booking System',
    description: 'A complete booking system for service businesses with scheduling, admin dashboard, and analytics.',
    features: [
      'Smart time slot booking',
      'Admin panel for managing appointments',
      'Booking history & analytics',
      'Payment simulation system',
    ],
    url: 'https://bookslotify.netlify.app',
    image: 'https://picsum.photos/seed/slot/800/600',
    tags: ['Booking', 'Dashboard', 'Analytics'],
  },
  {
    id: 'lumina',
    title: 'Lumina – Modern E-commerce Store',
    description: 'A premium e-commerce frontend designed for modern brands with high conversion-focused UI.',
    features: [
      'Product filtering and cart system',
      'Wishlist & user profile',
      'Smooth shopping experience',
      'Clean brand-focused UI',
    ],
    url: 'https://luminain.netlify.app',
    image: 'https://picsum.photos/seed/lumina/800/600',
    tags: ['E-commerce', 'UI/UX', 'React'],
  },
  {
    id: 'invopro',
    title: 'InvoPro – Smart GST Invoice System',
    description: 'A business tool to generate GST-compliant invoices with real-time calculations and export options.',
    features: [
      'Dynamic invoice generation',
      'GST calculation (India-specific)',
      'Invoice history & client management',
      'PDF download system',
    ],
    url: 'https://invoproin.netlify.app',
    image: 'https://picsum.photos/seed/invoice/800/600',
    tags: ['Fintech', 'Business', 'Tools'],
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [iframeError, setIframeError] = useState(false);
  const [loadingDetails, setLoadingDetails] = useState<string | null>(null);

  const openPreview = (project: Project) => {
    setSelectedProject(project);
    setLoading(true);
    setIframeError(false);
  };

  const closePreview = () => {
    setSelectedProject(null);
  };

  const handleViewDetails = (projectId: string) => {
    setLoadingDetails(projectId);
    // Simulate navigation loading
    setTimeout(() => {
      setLoadingDetails(null);
      // In a real app, you'd navigate here: router.push(`/projects/${projectId}`)
      console.log(`Navigating to details for ${projectId}`);
    }, 2000);
  };

  const handleShare = async (project: Project) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: project.title,
          text: project.description,
          url: project.url,
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(project.url);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <section id="projects" className="py-24 bg-neutral-50 dark:bg-neutral-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-4"
          >
            Featured Work
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-neutral-600 dark:text-neutral-400"
          >
            Real-world products designed to solve business problems.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02, y: -5 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white dark:bg-neutral-800 rounded-3xl overflow-hidden border border-neutral-200 dark:border-neutral-700 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500"
            >
              <div className="aspect-video overflow-hidden relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <div className="flex gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-xs font-medium rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 mb-6 line-clamp-2">
                  {project.description}
                </p>

                <ul className="space-y-2 mb-8">
                  {project.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-500">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center gap-4">
                  <button
                    onClick={() => openPreview(project)}
                    className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors active:scale-95"
                  >
                    <Maximize2 size={18} />
                    Live Preview
                  </button>
                  <button 
                    onClick={() => handleViewDetails(project.id)}
                    disabled={loadingDetails === project.id}
                    className="px-6 py-3 bg-neutral-100 dark:bg-neutral-700 text-neutral-900 dark:text-white rounded-xl font-bold hover:bg-neutral-200 dark:hover:bg-neutral-600 transition-colors active:scale-95 flex items-center justify-center min-w-[120px]"
                  >
                    {loadingDetails === project.id ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      'Details'
                    )}
                  </button>
                  <button
                    onClick={() => handleShare(project)}
                    className="p-3 bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-400 rounded-xl hover:bg-neutral-200 dark:hover:bg-neutral-600 transition-colors active:scale-95"
                    title="Share Project"
                  >
                    <Share2 size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Live Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex flex-col"
          >
            {/* Modal Header */}
            <div className="bg-neutral-900 border-b border-neutral-800 p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="hidden sm:flex items-center gap-2 px-4 py-1.5 bg-neutral-800 rounded-lg text-neutral-400 text-sm font-medium border border-neutral-700 min-w-[300px]">
                  <Globe size={14} />
                  <span className="truncate">{selectedProject.url}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <span className="text-white font-bold hidden sm:block">{selectedProject.title}</span>
                <button
                  onClick={closePreview}
                  className="p-2 hover:bg-neutral-800 rounded-lg text-neutral-400 hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="flex-1 relative bg-white">
              {loading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-neutral-50 dark:bg-neutral-900 z-10">
                  <Loader2 className="animate-spin text-blue-600 mb-4" size={48} />
                  <p className="text-neutral-600 dark:text-neutral-400 font-medium animate-pulse">
                    Initializing secure preview environment...
                  </p>
                </div>
              )}

              {iframeError ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-neutral-50 dark:bg-neutral-900 p-6 text-center">
                  <ShieldAlert className="text-red-500 mb-6" size={64} />
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">Preview not supported</h3>
                  <p className="text-neutral-600 dark:text-neutral-400 mb-8 max-w-md">
                    The project's security policy prevents it from being embedded. Opening directly instead...
                  </p>
                  <button 
                    onClick={() => window.location.href = selectedProject.url}
                    className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold flex items-center gap-2"
                  >
                    Open Project <ExternalLink size={18} />
                  </button>
                </div>
              ) : (
                <iframe
                  src={selectedProject.url}
                  className="w-full h-full border-none"
                  onLoad={() => setLoading(false)}
                  onError={() => setIframeError(true)}
                  title={selectedProject.title}
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
