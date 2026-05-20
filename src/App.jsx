import { useState } from "react";

import CoverPage from "./components/CoverPage";
import MainInvitation from "./components/MainInvitation";
import MemoryPage from "./components/MemoryPage";
import MemoryPageTwo from "./components/MemoryPageTwo";
import MemoryPageThree from "./components/MemoryPageThree";
import CountdownPage from "./components/CountdownPage";

import "./styles/coverPage.css";
import "./styles/mainInvitation.css";
import "./styles/memoryPage.css";
import "./styles/memoryPageTwo.css";
import "./styles/memoryPageThree.css";
import "./styles/countdownPage.css";

function App() {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <>
      {!isOpened ? (
        <CoverPage onOpen={() => setIsOpened(true)} />
      ) : (
        <>
          <MainInvitation />
          <MemoryPage />
          <MemoryPageTwo />
          <MemoryPageThree />
          <CountdownPage />
        </>
      )}
    </>
  );
}

export default App;