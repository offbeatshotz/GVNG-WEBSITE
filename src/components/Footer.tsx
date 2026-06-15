const Footer = () => {
  return (
    <footer className="py-8 mt-20 border-t border-brand-light/10">
      <div className="container mx-auto px-4 text-center font-roboto-mono text-sm text-brand-light/50">
        <p>&copy; {new Date().getFullYear()} GVNG Clan. All Rights Reserved.</p>
        <p className="mt-1">Built for the battleground.</p>
      </div>
    </footer>
  );
};

export default Footer;
