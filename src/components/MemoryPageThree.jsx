import "../../src/styles/memoryPageThree.css";

function MemoryPageThree() {
  return (
    <section className="memory-page-three">
      <div className="memory-three-container">
        
        <div className="memory-three-photo three-photo-one">
          <img src="/images/7.jpg" alt="Դպրոցական հիշողություն" />
        </div>

        <div className="memory-three-quote three-quote-one">
          <p>Սա պարզապես ավարտ չէ, այլ նոր ճանապարհի գեղեցիկ սկիզբ...</p>
        </div>

        <div className="memory-three-quote three-quote-two">
          <p>
            Ամեն հիշողություն մի փոքրիկ լույս է անցած օրերից...
          </p>
        </div>

        <div className="memory-three-photo three-photo-two">
          <img src="/images/8.jpg" alt="Դպրոցական հիշողություն" />
        </div>

        <div className="memory-three-photo three-photo-three">
          <img src="/images/9.jpg" alt="Դպրոցական հիշողություն" />
        </div>

      </div>
    </section>
  );
}

export default MemoryPageThree;