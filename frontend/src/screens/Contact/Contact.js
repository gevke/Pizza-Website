import React from 'react';

import styles from './Contact.module.css';

const Contact = () => (
  <div className={styles.contactSection}>
    <h1 className={styles.contactTitle}>Contact Us</h1>
    <p className={styles.contactText}>For catering inquiries, please email us at <a href="mailto:info@pizzalisa.com">info@pizzalisa.com</a> or call 123-456-7890.</p>
  </div>
);

export default Contact;
