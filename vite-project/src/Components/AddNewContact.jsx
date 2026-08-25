import React from "react";
import { useDispatch } from 'react-redux'
import { addContact } from "../redux/reducer";
import { nanoid } from "@reduxjs/toolkit";
export function AddNewContact({ onAddContact }) {
    const [inputText, setInputText] = React.useState('');
    const [inputNum, setInputNum] = React.useState('');

    const dispatch = useDispatch()

    const handleInputChangeText = (e) => {
        setInputText(e.target.value);
    };

    const handleInputChangeNum = (e) => {
        setInputNum(e.target.value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(addContact({name: inputText,
            number: inputNum,
            id: nanoid(),
        }))
        onAddContact(inputText, inputNum);
        setInputText('');
        setInputNum('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="name"
                
                title="Name may contain only letters, apostrophe, dash and spaces. For example Adrian, Jacob Mercer, Charles de Batz de Castelmore d'Artagnan"
                value={inputText}
                onChange={handleInputChangeText}
                required
            />

            <input
                type="tel"
                name="number"
               
                title="Phone number must be digits and can contain spaces, dashes, parentheses and can start with +"
                value={inputNum}
                onChange={handleInputChangeNum}
                required
            />

            <button type="submit">Add</button>
        </form>
    );
}


   