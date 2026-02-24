import React from 'react';
import './PeacockAnimation.css';
import peacockWing from '../../assets/images/peacockWing.png';

const PeacockAnimation = () => {
  return (
    <div className="peacock-animation">
      <img src={peacockWing} alt="Peacock Wing" className="peacock-wing" />
    </div>
  );
};

export default PeacockAnimation;
