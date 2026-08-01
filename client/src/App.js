import { useState, useEffect } from 'react';

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [email, setEmail] = useState('');

 const API_URL = '/users';

  const fetchUsers = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setUsers(data);
  };

  useEffect(() => { fetchUsers(); }, []);

  const addUser = async () => {
    if (!name || !age || !email) return;
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, age: Number(age), email }),
    });
    setName(''); setAge(''); setEmail('');
    fetchUsers();
  };

  const deleteUser = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    fetchUsers();
  };

  return (
    <div style={{ maxWidth: 500, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Utilisateurs</h1>
      <input placeholder="Nom" value={name} onChange={(e) => setName(e.target.value)} />
      <input placeholder="Âge" value={age} onChange={(e) => setAge(e.target.value)} />
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <button onClick={addUser}>Ajouter</button>
      <ul>
        {users.map((u) => (
          <li key={u._id}>
            {u.name} — {u.age} ans — {u.email}
            <button onClick={() => deleteUser(u._id)}>Supprimer</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;