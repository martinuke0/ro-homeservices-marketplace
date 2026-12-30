import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <header className="header">
        <div className="container">
          <h1>Servicii Casa Romania</h1>
          <p>Profesionisti verificati pentru casa ta</p>
        </div>
      </header>
      <main className="container">
        <h2>Cele mai cerute servicii</h2>
        <div className="card">
          <h3>Curatenie apartament</h3>
          <p>Deep cleaning, post-renovare, regulat. Cerere mare in Bucuresti si Cluj.</p>
          <Link href="/providers?service=curatenie"><button className="btn">Vezi profesionisti</button></Link>
        </div>
        <div className="card">
          <h3>Reparatii electrocasnice</h3>
          <p>Masini de spalat, frigidere, cuptoare. Raspuns rapid.</p>
          <Link href="/providers?service=reparatii"><button className="btn">Gaseste tehnician</button></Link>
        </div>
        <div className="card">
          <h3>Montaj aer conditionat & zugraveala</h3>
          <p>Servicii sezoniere cu cerere crescuta.</p>
          <Link href="/providers"><button className="btn">Exploreaza</button></Link>
        </div>
        <section style={{marginTop: '40px'}}>
          <h2>De ce functioneaza</h2>
          <ul>
            <li>Cerere > oferta de calitate in orasele principale</li>
            <li>Comision 15-20% pe job finalizat</li>
            <li>Usor de pornit: recruteaza 20 de meseriasi local</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
