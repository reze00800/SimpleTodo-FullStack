import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function TodoApp() {
    const [tasks, setTasks] = useState([]);
    const [input, setInput] = useState("");
    const navigate = useNavigate();

    
    const getToken = () => localStorage.getItem("token");

    
    const fetchTasks = async () => {
        const token = getToken();
        if (!token) { navigate("/"); return; } 

        try {
           
            const res = await axios.get("https://localhost:7102/api/Todo", {
                headers: { Authorization: `Bearer ${token}` } 
            });
            setTasks(res.data);
        } catch (err) { console.error(err); }
    };

    useEffect(() => { fetchTasks(); }, []);

   
    const addTask = async () => {
        if (!input) return;
        const token = getToken();
        try {
           
            await axios.post("https://localhost:7102/api/Todo", 
                { title: input, isCompleted: false }, 
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setInput(""); 
            fetchTasks();
        } catch (err) { console.error(err); }
    };

   
    const deleteTask = async (id) => {
        const token = getToken();
        try {
            
            await axios.delete(`https://localhost:7102/api/Todo/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchTasks();
        } catch (err) { console.error(err); }
    };

    
    const logout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <div className="container mt-5" style={{ maxWidth: "500px" }}>
            <div className="d-flex justify-content-between mb-4">
                <h2>My Tasks</h2>
                <button onClick={logout} className="btn btn-danger btn-sm">Logout</button>
            </div>

            <div className="input-group mb-3">
                <input 
                    className="form-control" 
                    placeholder="New Task..." 
                    value={input} 
                    onChange={e => setInput(e.target.value)} 
                />
                <button className="btn btn-success" onClick={addTask}>Add</button>
            </div>

            <ul className="list-group">
                {tasks.map(t => (
                    <li key={t.id} className="list-group-item d-flex justify-content-between">
                        <span>{t.title}</span>
                        <button onClick={() => deleteTask(t.id)} className="btn btn-sm btn-outline-danger">X</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TodoApp;