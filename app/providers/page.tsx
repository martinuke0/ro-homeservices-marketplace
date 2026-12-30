const providers = [
  { id: 1, name: 'Maria Cleaning', service: 'curatenie', city: 'Bucuresti', rating: 4.8, jobs: 120 },
  { id: 2, name: 'Ion Reparatii', service: 'reparatii', city: 'Cluj-Napoca', rating: 4.9, jobs: 85 },
  { id: 3, name: 'Echipa Zugraveala', service: 'zugraveala', city: 'Timisoara', rating: 4.7, jobs: 60 },
];

export default function Providers() {
  return (
    <div className="container">
      <h1>Profesionisti disponibili</h1>
      {providers.map(p => (
        <div key={p.id} className="card">
          <h3>{p.name}</h3>
          <p>Serviciu: {p.service} | Oras: {p.city}</p>
          <p>Rating: {p.rating} | Joburi: {p.jobs}</p>
          <button className="btn">Contacteaza</button>
        </div>
      ))}
    </div>
  );
}
