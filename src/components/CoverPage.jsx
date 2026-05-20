function CoverPage({ onOpen }) {
  return (
    <section className="cover-page">
      <div className="cover-wrapper" onClick={onOpen}>
        <img
          src="/images/bg.png"
          alt="Ծրար"
          className="cover-envelope-img"
        />

        <div className="cover-top-text">
          <p>2014–2026թթ.</p>
          <h1>Շրջանավարտներ</h1>
        </div>

        <div className="cover-bottom-text">
          <h2>Վ. Տերյանի թիվ 1</h2>
          <h2>հանրային դպրոց</h2>
        </div>

        <div className="click-text">
          Սեղմիր ծրարի վրա՝ բացելու հրավիրատոմսը
        </div>
      </div>
    </section>
  );
}

export default CoverPage;