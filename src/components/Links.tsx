const Links = () => {
  return (
    <section className="py-12">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-center">
        <a 
          href="https://discord.gg/ECmhj7xqyd" 
          target="_blank" 
          rel="noopener noreferrer"
          className="font-bebas text-2xl uppercase tracking-wider bg-brand-yellow text-brand-dark px-10 py-4 w-full md:w-auto text-center hover:bg-brand-light transition-colors duration-300"
        >
          Join our Discord
        </a>
        <a 
          href="https://pubg.report" 
          target="_blank" 
          rel="noopener noreferrer"
          className="font-bebas text-2xl uppercase tracking-wider border-2 border-brand-light text-brand-light px-10 py-4 w-full md:w-auto text-center hover:bg-brand-light hover:text-brand-dark transition-colors duration-300"
        >
          PUBG.report
        </a>
      </div>
    </section>
  );
};

export default Links;
