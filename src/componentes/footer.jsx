import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapMarkerAlt, faClock, faPhone } from '@fortawesome/free-solid-svg-icons';
import '../estilos/footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div>
        <div className="footer-item">
          <FontAwesomeIcon icon={faMapMarkerAlt} className="footer-icon" />
          <p>Don Bosco 1725, San Miguel de Tucumán<br/>
            Fanzolato y Avellaneda, Yerba Buena</p>
        </div>
        <div className="footer-item">
          <FontAwesomeIcon icon={faClock} className="footer-icon" />
          <p>Lun-Vie: 6:30 AM a 13:30 PM / 16:30 PM a 21 PM<br/>
            Dom: 7 AM a 13:30 PM</p>
        </div>
        <div className="footer-item">
          <FontAwesomeIcon icon={faPhone} className='footer-icon' />
          <p>4233902</p>
        </div>
      </div>
      <div className="footer-item">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3560.541472809504!2d-65.2250353248904!3d-26.82272498944926!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94225c424fa0d7ef%3A0x495f98718be587f3!2sPanificaci%C3%B3n%20Las%20Delicias!5e0!3m2!1ses!2sar!4v1717717801899!5m2!1ses!2sar"
          width="400"
          height="200"
          style={{ border: '0' }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </footer>
    
  );
};

export default Footer;