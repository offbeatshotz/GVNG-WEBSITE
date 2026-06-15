const members = [
  { id: 1, name: 'Havoc' },
  { id: 2, name: 'Viper' },
  { id: 3, name: 'Ghost' },
  { id: 4, name: 'Rogue' },
  { id: 5, name: 'Specter' },
  { id: 6, name: 'Warden' },
];

const Roster = () => {
  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-bebas text-5xl uppercase tracking-wider mb-8 text-center">Clan Roster</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-2">
          {members.map(member => (
            <div key={member.id} className="border-l-4 border-brand-yellow pl-4 py-2">
              <p className="font-roboto-mono text-lg text-brand-light">{member.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Roster;
