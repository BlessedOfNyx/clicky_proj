import { useState } from "react";
import toast, { Toaster } from 'react-hot-toast'
import styles from './Contact.module.css'

const Contact = () => {
    const submitToast = () => toast('Form submitted!');
    const [formData, setFormData] = useState({ inputName:"", email:"", message:"" })

    const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});
    const handleSubmit = (e) => {e.preventDefault();console.log(formData);submitToast();}
    return (
        <div className={styles.contact_container}>
            <div style={{ marginTop: '100px' }}></div>
            <h1>Contact me!</h1>
            <form className={styles.contact_form} onSubmit={handleSubmit}>
                <input className={styles.contact_input} type="text" name="inputName" value={formData.inputName} onChange={handleChange} placeholder="Your name" required/>
                <input className={styles.contact_input} type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Your email" required/>
                <textarea className={styles.contact_textarea} type="text" name="message" value={formData.message} onChange={handleChange} rows={5} placeholder="Your message" required/>
                <button className={styles.contact_submit} type="submit">Submit</button>
            </form>
            <Toaster/>
        </div>
    );
}
 
export default Contact;