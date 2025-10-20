import Footer from "../components/footer";
import NavBar from "../components/navBar";
import InformationBox from "../components/informationBox";
import Orb from '../components/orb';
import './homepage.css';

function Homepage() {
  return (
    <>
      <header>
        <NavBar />
      </header>


 
        <div style={{ width: '100%', height: '600px', position: 'relative' }}>
        <Orb
          hoverIntensity={0.5}
          rotateOnHover={true}
          hue={0}
          forceHoverState={false}
        >
          <InformationBox />
        </Orb>
      </div>
   
      <footer>
        <Footer />
      </footer>
    </>
  );
}

export default Homepage;



