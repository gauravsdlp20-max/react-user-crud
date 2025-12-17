import { useEffect, useState } from "react"
import axios from "axios"

function TodoList() {

    const [ list, setList ] = useState([]);
    const [ formData, setFormData ] = useState({
        name: "",
        email: "",
        phone: "",
        city: "",
        zipcode: "",
    });
    const [ editId, setEditId ] = useState(null);

    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/users")
            .then(res => setList(res.data));
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [ e.target.name ]: e.target.value
        });
    };


    const handleSubmit = (e) => {
        e.preventDefault();

        const newUser = {
            id: editId ? editId : Date.now(),
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            address: {
                city: formData.city,
                zipcode: formData.zipcode,
            },
        };

        if (editId) {
            setList(list.map(user => (user.id === editId ? newUser : user)));
            setEditId(null);
        } else {
            setList([ ...list, newUser ]);
        }

        setFormData({ name: "", email: "", phone: "", city: "", zipcode: "" });
    };

    const handleEdit = (user) => {
        setEditId(user.id);
        setFormData({
            name: user.name,
            email: user.email,
            phone: user.phone,
            city: user.address.city,
            zipcode: user.address.zipcode,
        });
    };

    const handleDelete = (id) => {
        setList(list.filter(user => user.id !== id));
    };
    return (
        <div>
            <h1>Users List</h1>
            <form onSubmit={handleSubmit}>
                <input name="name" placeholder="name" value={formData.name} onChange={handleChange} />
                <input name="email" placeholder="email" value={formData.email} onChange={handleChange} />
                <input name="phone" placeholder="phone" value={formData.phone} onChange={handleChange} />
                <input name="city" placeholder="city" value={formData.city} onChange={handleChange} />
                <input name="zipcode" placeholder="zipcode" value={formData.zipcode} onChange={handleChange} />
                <button type="submit">{editId ? "Update" : "Add"}</button>
            </form>
            <br />
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>City (Zip)</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {list.map(user => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.phone}</td>
                            <td>{user.address?.city} ({user.address?.zipcode})</td>
                            <td>
                                <button onClick={() => handleEdit(user)}>Edit</button>
                                <button onClick={() => handleDelete(user.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default TodoList
