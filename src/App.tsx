import { Header } from "./component/Header";
import {ChallengeCard} from "./component/Challengecard";
import {Calendrier} from "./component/Calendrier";
import { Categories} from "./component/Categories"
function App() {
  return (
    <>
  <Header />
  <ChallengeCard />
  <Calendrier/> 
  <Categories/>
    </>
  );
}

export default App;