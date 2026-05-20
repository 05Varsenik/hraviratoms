import { useEffect, useState } from "react";

function CountdownPage() {
  const finalBellDate = new Date("2026-05-25T12:00:00");

  const getTimeLeft = () => {
    const now = new Date();
    const difference = finalBellDate - now;

    if (difference <= 0) {
      return {
        days: "00",
        hours: "00",
        minutes: "00",
        seconds: "00",
      };
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    return {
      days: String(days).padStart(2, "0"),
      hours: String(hours).padStart(2, "0"),
      minutes: String(minutes).padStart(2, "0"),
      seconds: String(seconds).padStart(2, "0"),
    };
  };

  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="countdown-page">
      <div className="countdown-wrapper">
        <img
          src="/images/bg2.png"
          alt="Վերջին զանգի հաշվարկ"
          className="countdown-bg"
        />

        <div className="countdown-content">
          <h2>Մինչ</h2>
          <h1>Վերջին զանգ</h1>

          <div className="countdown-line"></div>

          <div className="countdown-boxes">
            <div className="count-box">
              <span>{timeLeft.days}</span>
              <p>Օր</p>
            </div>

            <div className="count-box">
              <span>{timeLeft.hours}</span>
              <p>Ժամ</p>
            </div>

            <div className="count-box">
              <span>{timeLeft.minutes}</span>
              <p>Րոպե</p>
            </div>

            <div className="count-box">
              <span>{timeLeft.seconds}</span>
              <p>Վայրկյան</p>
            </div>
          </div>

          <p className="countdown-bottom-text">
            Մենք անհամբեր սպասում ենք 
            այս հիշարժան օրվան
          </p>
        </div>
      </div>
    </section>
  );
}

export default CountdownPage;