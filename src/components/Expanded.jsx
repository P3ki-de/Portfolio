import { useState } from 'react';
import './Expanded.css';
import OptionWheel from './Optionwheel.jsx';
export default function Expandable() {
  const [open, setOpen] = useState(false);
  const [animationActive, setAnimationActive] = useState(false);
  return (
    <div >
      <div onClick={() => setOpen(!open) || setAnimationActive(!animationActive)}  className={`Name ${animationActive ? "animate" : ""}` }onAnimationEnd={() => setAnimationActive(false)} >
        Filip Jankowski

        <p className="funkybutton">Click </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateRows: open ? '1fr' : '0fr',
          transition: 'grid-template-rows 0.7s ease',
        }}
      >
        
        <div style={{ overflow: 'hidden' }}>
        <p className="myd">Comp Sci / Software Engineer</p>
          <p className="myd">Ad design and Marketing Hobbyist</p>
            <p className="myd">Interested in Web Development</p>
            <p className="myd">Proud designer and maker of my own Macro board</p>
         
        </div>
      </div>
    </div>
  );
}
