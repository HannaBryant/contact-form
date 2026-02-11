import { useState } from 'react'
import './ContactForm.css';

const url = import.meta.env.VITE_BASE_URL + "contact_form";
const token = import.meta.env.VITE_TOKEN;


export const ContactForm = () => {

    const [name, setName] = useState("");
    const [message, setMessage] = useState("");

    const onChangeName = (event) => {
        setName(event.target.value);
    }

    const onChangeMessage = (event) => {
        setMessage(event.target.value);
    }



    const onSubmitHandler = async (event) => {
        event.preventDefault();

        const lead = {
            name,
            message
        }

        const response = await fetch(url, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                apikey: token
            },
            body: JSON.stringify(lead)
        });

        alert(`Thank you, ${name}! Your message: "${message}" has been sent.`);

        setName("");
        setMessage("");
    };

    return (
        <>
            <main className= 'container'>

                <form onSubmit={onSubmitHandler}>
                    <div className="mb-4">
                        <label className="form-label">Name</label>
                        <input type="text" className="form-control" value={name} onChange={onChangeName} />
                    </div>

                    <div className="mb-4">
                        <label className="form-label">Message</label>
                        <textarea className="form-control" value={message} onChange={onChangeMessage} />
                    </div>

                    <button className='btn btn-primary w-100'>Send</button>
                    </form>

            </main>
        </>
    )
}
