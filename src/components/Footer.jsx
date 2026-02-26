function Footer() {
  return (
    <footer className="bg-black text-white py-6 mt-16">
      <div className="max-w-6xl mx-auto text-center space-y-3">
        
        <p className="text-lg font-semibold">
          Rajalakshmi | MERN Stack Developer
        </p>

        <div className="space-x-6">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-400"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-400"
          >
            LinkedIn
          </a>
        </div>

        <p className="text-sm text-gray-400">
          © 2026 All rights reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;