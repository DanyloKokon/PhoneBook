import React from "react";
import { useSelector } from "react-redux";

export function RenderContact(props) {

    const { contacts } = useSelector((state) => state.contacts)





    return <ul>
        {contacts.map(contact => (

            <li key={contact.id}>

                <label>
                    {contact.name}{'     '}
                </label>

                <label >
                    {contact.number}
                </label>
                <button onClick={() => { console.log(contact.id); props.DeleteContact(contact.id) }} type="button">Delete</button>
            </li>
        ))}
    </ul>

}