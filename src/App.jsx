import { Footer } from "./components/footer/Footer";
import { Header } from "./components/header/Header";
import { MainContent } from "./components/mainContent/MainContent";
import { Message } from "./components/message/Message";

export const App = () => {
  return (
    <div className="app">
      <Header />
      <MainContent/>
      <Footer />
      <Message />
    </div>
  )
}
