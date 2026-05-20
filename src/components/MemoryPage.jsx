import "../../src/styles/memoryPage.css";

function MemoryPage() {
  return (
    <section className="memory-page">
      <div className="memory-container">
        
        <div className="memory-photo photo-one">
          <img src="/images/1.jpg" alt="Դպրոցական հիշողություն" />
        </div>

        <div className="memory-quote quote-one">
          <p>Ապագան սկսվում է հենց այս պահից...</p>
        </div>

        <div className="memory-quote quote-two">
          <p>
            Մի օր կհասկանանք, որ ամենաթանկ տարիները այստեղ անցան...
          </p>
        </div>

        <div className="memory-photo photo-two">
          <img src="/images/2.jpg" alt="Դպրոցական հիշողություն" />
        </div>

        <div className="memory-photo photo-three">
          <img src="/images/3.jpg" alt="Դպրոցական հիշողություն" />
        </div>

      </div>
    </section>
  );
}

export default MemoryPage;