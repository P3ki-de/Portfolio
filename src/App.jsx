import Gallery from './components/Gallery.jsx';
import Expandable from './components/Expanded.jsx';
import './App.css';


function App() {


  return (
    <>
      <div className="Main">
            <div className="Main-Content" >
                <Expandable />
            </div>
            <div className="Portfolio">
                <p className="Psign">Portfolio</p>

                <Gallery />
            </div>
      </div>

      <div className="Stopka">
        Version 1.0.1 made by Philip "P3ki" Jankowski. All rights reserved. 2026.
      </div>
    </>
  )
}

export default App
