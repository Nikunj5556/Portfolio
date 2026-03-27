import React from 'react';
import { Github, Linkedin, Twitter, Code2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 border-t border-neutral-200 dark:border-neutral-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white">
              <Code2 size={18} />
            </div>
            <span className="text-lg font-bold tracking-tight text-neutral-900 dark:text-white">
              Dev<span className="text-blue-600">Premium</span>
            </span>
          </div>

          <p className="text-neutral-500 text-sm">
            © {new Date().getFullYear()} DevPremium. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <a href="#" className="text-neutral-500 hover:text-blue-600 transition-colors">
              <Github size={20} />
            </a>
            <a href="#" className="text-neutral-500 hover:text-blue-600 transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="#" className="text-neutral-500 hover:text-blue-600 transition-colors">
              <Twitter size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
