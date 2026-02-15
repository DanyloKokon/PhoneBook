import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React from 'react'
import AddNewContact from './Components/AddNewContact'
import RenderContact from './Components/RenderContacts'


class App extends React.Component {
  state = {
    contacts: [
      { id: 'id-1', name: 'Rosie Simpson', number: '459-12-56' },
      { id: 'id-2', name: 'Hermione Kline', number: '443-89-12' },
      { id: 'id-3', name: 'Eden Clements', number: '645-17-79' },
      { id: 'id-4', name: 'Annie Copeland', number: '227-91-26' },
    ],
    filter: '',
    name: '',
    number: ''
  }



  AddContact = (name, tel) => {
    const newContact = {
      id: Date.now(),
      name: name,
      number: tel
    }
    this.setState({ contacts: [...this.state.contacts, newContact] })
  }

  DelateContact = (id) => {
      this.setState((prevState)=>{
        return{contacts: prevState.contacts.filter((contact)=>{
         return id !== contact.id
        }) } 
      })
    }



  render() {
    return <>
      <AddNewContact onAddContact={this.AddContact}/>
      <RenderContact DelateContact={this.DelateContact} contacts={this.state.contacts}/>
    </>
  }

}

export default App
