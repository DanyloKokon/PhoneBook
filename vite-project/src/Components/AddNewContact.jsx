import React from "react";
export default class AddNewContact extends React.Component {

    state = {
        InputText: '',
        InputNum:''
    }


    handleInputChangeText = (e) => {
        this.setState({ InputText: e.target.value });
    }

    handleInputChangeNum = (e) => {
        this.setState({ InputNum: e.target.value });
    }

    handelSubmit = (e) => {
        e.preventDefault();
        this.props.onAddContact(this.state.InputText, this.state.InputNum);
        this.setState({ InputText: '' });
        this.setState({InputNum: '' });
    }


    render() {
       return <form action="submit" onSubmit={this.handelSubmit}>
            <input
                type="text"
                name="name"
                pattern="^[a-zA-Zа-яА-Я]+(([' -][a-zA-Zа-яА-Я ])?[a-zA-Zа-яА-Я]*)*$"
                title="Name may contain only letters, apostrophe, dash and spaces. For example Adrian, Jacob Mercer, Charles de Batz de Castelmore d'Artagnan"
                onChange={this.handleInputChangeText}
                required
            />

            <input
                type="tel"
                name="number"
                pattern="\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}"
                title="Phone number must be digits and can contain spaces, dashes, parentheses and can start with +"
                onChange={this.handleInputChangeNum}
                required
            />

            <button type="submit">Add</button>
        </form>
    }
}