import React from "react";
export default class FilterComp extends React.Component {
    state = {
        filter: ''
        
    }



    handelChange = (e) => {
        this.setState({ filter: e.target.value });
    }

    onFilterChange = (e) => {
        this.props.onFilterChange(this.state.filter);
    }

    render() {
        return (
             <form action="">
                <input type="text" value={this.state.filter} onChange={this.handelChange} onBlur={this.onFilterChange} />
             </form>
        );
    }
}