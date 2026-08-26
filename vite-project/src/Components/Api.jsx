const API_URL = "https://connections-api.goit.global/";


export const addUser = async (user) => {
    const response = await fetch(`${API_URL}users/signup`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(user)
    });
    if (!response.ok) {
        throw new Error(`API error! Status: ${response.status}`);
    }
    return await response.json();
};

export const logUser = async (user) => {
    const response = await fetch(`${API_URL}users/login`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(user)
    });
    if (!response.ok) {
        throw new Error(`API error! Status: ${response.status}`);
    }
    return await response.json();
};