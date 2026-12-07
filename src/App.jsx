import Gallery from './components/Gallery.jsx';
import Expandable from './components/Expanded.jsx';
import './App.css';

function openup(){

}

function App() {


  return (
    <>
      <div className="Main">
            <div className="Main-Content" onClick={openup()}>
                <Expandable />
            </div>
            <div className="Portfolio">
                <p className="Psign">Portfolio</p>

                <Gallery />
            </div>
      </div>
    </>
  )
}

export default App
