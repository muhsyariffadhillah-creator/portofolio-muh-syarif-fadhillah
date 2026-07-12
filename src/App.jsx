import { useState } from "react";

import MainLayout from "./layouts/MainLayout";
import Landing from "./components/Landing/Landing";
import Binder from "./components/Binder/Binder";

export default function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <MainLayout>
      {isOpen ? (
        <Binder />
      ) : (
        <Landing onOpen={() => setIsOpen(true)} />
      )}
    </MainLayout>
  );
}