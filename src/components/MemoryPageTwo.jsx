import "../../src/styles/memoryPageTwo.css";

function MemoryPageTwo() {
  return (
    <section className="memory-page-two">
      <div className="memory-two-container">
        
        <div className="memory-two-photo two-photo-one">
          <img src="/images/4.jpg" alt="Դպրոցական հիշողություն" />
        </div>

        <div className="memory-two-quote two-quote-one">
         <p>Այստեղ մնացին մեր ժպիտները...</p>
        </div>

        <div className="memory-two-quote two-quote-two">
        
           <p>Տարիները կանցնեն, բայց այս օրերի ջերմությունը միշտ կմնա...</p>
        
        </div>

        <div className="memory-two-photo two-photo-two">
          <img src="/images/5.jpg" alt="Դպրոցական հիշողություն" />
        </div>

        <div className="memory-two-photo two-photo-three">
          <img src="/images/6.jpg" alt="Դպրոցական հիշողություն" />
        </div>

      </div>
    </section>
  );
}

export default MemoryPageTwo;