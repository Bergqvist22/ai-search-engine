import Footer from "../components/footer";
import NavBar from "../components/navBar";
import InformationBox from "../components/informationBox";
import Orb from '../components/orb';
import './homepage.css';

function Homepage() {
  return (
    <div className="page-container">
      <header>
        <NavBar />
      </header>

      <main>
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
      </main>

      <Footer />
    </div>
  );
}

export default Homepage;



