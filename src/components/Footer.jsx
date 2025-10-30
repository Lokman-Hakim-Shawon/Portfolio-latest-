import React from 'react';

const Footer = () => {
    return (
        <footer className="mb-0 border-t border-gray-800 py-6 text-center text-sm text-gray-500">
      © {new Date().getFullYear()} Lokman Hakim. All rights reserved.
    </footer>
    );
};

export default Footer;