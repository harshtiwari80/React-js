import { useState } from "react";

export default function Form() {
    let [formData, setFormData] = useState({
        fullName: "",
        username: "",
        password: "",
    });


    let handleInputChange = (event) => {
        setFormData((currData) => {
            return { ...currData, [event.target.name]: event.target.value };
        });
    };

    let handleSubmit = (event) => {
        event.preventDefault();
        setFormData({
            fullName: "",
            username: "",
            password: "",
        })
    };

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="fullName">Full Name</label>
            <input
                type="text"
                placeholder="Enter full name"
                value={formData.fullName}
                id="fullName"
                name="fullName"
                onChange={handleInputChange} />
            <br /><br />
            <label htmlFor="username">Username</label>
            <input
                type="text"
                placeholder="Enter user name"
                value={formData.username}
                id="username"
                name="username"
                onChange={handleInputChange} />
            <br /><br />
            <label htmlFor="password">Password</label>
            <input
                placeholder="Enter password"
                type="password"
                value={formData.password}
                id="password"
                name="password"
                onChange={handleInputChange} />
            <button>Submit</button>
        </form>
    )
};