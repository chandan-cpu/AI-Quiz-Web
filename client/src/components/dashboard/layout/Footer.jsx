const links = ["Privacy", "Terms", "Support", "Contact"];

const Footer = () => (
  <footer className="mt-4 border-t border-slate-200/70 px-4 py-5 sm:px-6 lg:px-8 dark:border-white/10">
    <div className="flex flex-col items-center justify-between gap-3 text-sm text-slate-400 sm:flex-row">
      <p>© {new Date().getFullYear()} QuizAI. All rights reserved.</p>
      <div className="flex items-center gap-5">
        {links.map((link) => (
          <a key={link} href="#" className="transition-colors hover:text-brand-600 dark:hover:text-brand-400">
            {link}
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
