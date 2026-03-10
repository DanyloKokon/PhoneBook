import React from "react";
export function RenderContact(props) {



    



    return <ul>
        {props.contacts.map(contact => (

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