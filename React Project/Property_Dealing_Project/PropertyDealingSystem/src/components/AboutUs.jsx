import React from 'react';
import pic1 from './pictures/1.jpg';
import pic2 from './pictures/2.jpg';
import pic3 from './pictures/3.jpg';
import pic4 from './pictures/4.jpg';
import './AboutUs.css';
import logoImage from './pictures/t3.png';
import { Link } from 'react-router-dom';

function AboutUs() {
  return (
    
    <div className="aboutus-wrapper">
      
      <div className="about-container">
        <h1>About Us</h1>
        <p className="about-description">
          Welcome to our Property Management website! Meet our dedicated team who ensures your properties are well managed.
        </p>

        <div className="team">
          {[{ pic: pic1, name: 'John Powell', role: 'Customer Service Support' },
            { pic: pic2, name: 'Thomas Powell', role: 'Marketing' },
            { pic: pic3, name: 'Tom Wilson', role: 'Designer' },
            { pic: pic4, name: 'Samuel Palmer', role: 'Marketing' }
          ].map((member, index) => (
            <div className="team-member" key={index}>
              <img src={member.pic} alt={member.name} />
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </div>
          ))}
        </div>

        <div className="buttons">
          <Link to="/GetInTouch" className="button">
            Get In Touch →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
