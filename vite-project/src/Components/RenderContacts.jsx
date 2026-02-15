import React from "react";
export default class RenderContact extends React.Component {





    render() {
        return <ul>
            {this.props.contacts.map(contact => (

                <li key={contact.id}>

                    <label>
                        {contact.name}{'     '}
                    </label>

                    <label >
                        {contact.number}
                    </label>
                    <button onClick={() => { console.log(contact.id); this.props.DelateContact(contact.id) }} type="button">Delate</button> 
                </li>
            ))}
        </ul>
    }
}