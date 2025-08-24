// src/components/Footer.js
import React from 'react';

const Footer = () => {
  return (
    <footer className="flex-shrink-0 p-4 text-center text-sm text-text-secondary border-t border-border bg-white">
      <p>&copy; {new Date().getFullYear()} My Drive Clone. All rights reserved.</p>
      <p className="mt-1">
        Built with React, Node.js, and Supabase.
      </p>
    </footer>
  );
};

export default Footer;