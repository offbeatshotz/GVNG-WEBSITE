const Hero = () => {
  return (
    <section className="relative flex items-center justify-center h-screen overflow-hidden">
      <div className="z-10 text-center p-4">
        <h1 className="font-bebas text-8xl md:text-9xl lg:text-[12rem] tracking-tighter text-brand-light uppercase">
          GVNG
        </h1>
        <p className="font-roboto-mono text-brand-light/70 max-w-lg mx-auto">
          A competitive PUBG clan focused on strategy, skill, and community.
        </p>
      </div>
      <div className="absolute inset-0 bg-brand-dark/50 z-0"></div>
      {/* Placeholder for a background image or video */}
      <div className="absolute inset-0 bg-zinc-800 z-[-1]" style={{backgroundImage: `url('https://core-normal.traeapi.us/api/ide/v1/text_to_image?prompt=a%20gritty%2C%20atmospheric%20battleground%20scene%20from%20PUBG%2C%20dark%2C%20smoky%2C%20industrial%2C%20brutalist%20architecture%2C%20hyperrealistic%2C%20cinematic%20lighting&image_size=landscape_16_9')`, backgroundSize: 'cover', backgroundPosition: 'center'}}></div>
    </section>
  );
};

export default Hero;
