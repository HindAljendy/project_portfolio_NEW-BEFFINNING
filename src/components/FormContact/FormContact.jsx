import React from 'react'
import './FormContact.css'

const FormContact = () => {
    return (
        <div className='form-contact'>
            <form>
                <label>Name</label>
                <input type="text" />
                <label>Email</label>
                <input type="email" />
                <label>Subject</label>
                <input type="text" />
                <label>Message</label>
                <textarea row="10" placeholder='Type Your Message Here..'></textarea>
                <button className='btn'>Submit</button>
            </form>
        </div>
    )
}

export default FormContact