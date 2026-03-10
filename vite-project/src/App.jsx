import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React from 'react'
import {AddNewContact} from './Components/AddNewContact'
import {RenderContact} from './Components/RenderContacts'
import {FilterComp} from './Components/FilterContacts'

function App() {
  const [contacts, setContacts] = useState([
    { id: 'id-1', name: 'Rosie Simpson', number: '459-12-56' },
    { id: 'id-2', name: 'Hermione Kline', number: '443-89-12' },
    { id: 'id-3', name: 'Eden Clements', number: '645-17-79' },
      { id: 'id-4', name: 'Annie Copeland', number: '227-91-26' },
    ])

  const [filter, setFilter] = useState('')
  

  // useEffect(() => {
  //   window.localStorage.setItem(
  //     'contacts',
  //     JSON.stringify(contacts)
  //   )
  // }, [contacts])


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




  
    return <>
      <AddNewContact onAddContact={AddContact} />
      <RenderContact DeleteContact={DeleteContact} contacts={VisibleContacts(filter)} />
      <FilterComp filter={filter} onFilterChange={(filter) => setFilter(filter)} />
    </>
  

}

export default App
