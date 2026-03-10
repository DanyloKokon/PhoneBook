import React from "react";
export function FilterComp({ filter, onFilterChange }) {
    const [inputFilter, setInputFilter] = React.useState(filter);

    const handleFilterChange = (e) => {
        setInputFilter(e.target.value);
    };

    const handleBlur = () => {
        onFilterChange(inputFilter);
    };

    return (
        <form action="">
            <input
                type="text"
                value={inputFilter}
                onChange={handleFilterChange}
                onBlur={handleBlur}
            />
        </form>
    );
}



   