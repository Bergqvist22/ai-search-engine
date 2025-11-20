import Footer from "../components/footer";
import ChatButton from "../components/button";
import InformationBox from "../components/informationBox";
import Orb from '../components/orb';
import './homepage.css';

function Homepage() {
  return (
    <div className="page-container">
      <main>
        <div style={{ width: '100%', height: '100%', position: 'relative' }}>
          <Orb
            hoverIntensity={0.5}
            rotateOnHover={true}
            hue={0}
            forceHoverState={false}
          >
            <div className="content-wrapper">
              <InformationBox />
              <div className="buttons-container">
              <ChatButton text="Chat" />
              <ChatButton text="LogIn" />
              </div>
            </div>
          </Orb>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Homepage;



