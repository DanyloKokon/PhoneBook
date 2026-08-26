import { useState, useEffect } from 'react'

import { NavLink } from "react-router-dom";
import { AddNewContact } from '../Components/AddNewContact'
import { RenderContact } from '../Components/RenderContacts'
import { FilterComp } from '../Components/FilterContacts'

function Contacts() {
    const [contacts, setContacts] = useState(() => {
        const savedContacts = localStorage.getItem('contacts');
        return savedContacts ? JSON.parse(savedContacts) : [];
    })

    const [filter, setFilter] = useState('')



    useEffect(() => {
        localStorage.setItem('contacts', JSON.stringify(contacts))
    }, [contacts])


    const AddContact = (name, tel) => {
        const newContact = {
            id: Date.now(),
            name: name,
            number: tel
        }

        setContacts([...contacts, newContact])
    }

    const DeleteContact = (id) => {
        setContacts(contacts.filter((contact) => {
            return id !== contact.id
        }))
    }

    const VisibleContacts = (filt) => {
        return contacts.filter((contact) => {

            return contact.name.includes(filt)

        })
    }


    return (
        <>
            <NavLink to="sing-up">Sing up</NavLink>
            <AddNewContact onAddContact={AddContact} />
            <RenderContact DeleteContact={DeleteContact} contacts={VisibleContacts(filter)} />
            <FilterComp filter={filter} onFilterChange={(filter) => setFilter(filter)} />
        </>
    );
}

export default Contacts;