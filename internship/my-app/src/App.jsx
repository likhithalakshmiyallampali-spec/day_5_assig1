import React, { useState } from 'react';

const UserProfile = ({ user, onDelete }) => {
  const [showMore, setShowMore] = useState(false);

  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px', borderRadius: '8px', fontFamily: 'sans-serif' }}>
      <h3>{user.name}</h3>
      <p>Job: {user.jobTitle}</p>
      <p>Company: {user.company}</p>

      {showMore && (
        <div style={{ marginTop: '10px', padding: '10px', background: '#f0f0f0' }}>
          <p>Email: {user.email}</p>
          <p>Phone: {user.phone}</p>
        </div>
      )}

      <button onClick={() => setShowMore(!showMore)}>
        {showMore ? 'Show Less' : 'Show More'}
      </button>
      <button onClick={() => onDelete(user.id)} style={{ marginLeft: '10px', color: 'red' }}>
        Delete
      </button>
    </div>
  );
};

export default function App() {
  const [users, setUsers] = useState([
    { id: 1, name: "Arjun Kumar", jobTitle: "Developer", company: "Tech Inc", email: "arjun@test.com", phone: "12345" },
    { id: 2, name: "Sneha Reddy", jobTitle: "Designer", company: "Creative Co", email: "sneha@test.com", phone: "67890" }
  ]);

  const deleteUser = (id) => setUsers(users.filter(u => u.id !== id));

  return (
    <div style={{ padding: '20px' }}>
      <h1>User Profiles</h1>
      {users.map(u => (
        <UserProfile key={u.id} user={u} onDelete={deleteUser} />
      ))}
    </div>
  );
}