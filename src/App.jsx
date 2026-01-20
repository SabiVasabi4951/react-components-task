import React, { useState } from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>React: Компоненты и Props</h1>
        <p>Управление списком пользователей</p>
      </header>
      <main>
        <UserList />
      </main>
      <footer className="App-footer">
        <p>Домашнее задание React: компоненты, JSX, props</p>
      </footer>
    </div>
  );
}

function UserList() {
 
  const initialUsers = [
    { id: 1, name: 'Борис Орлов', email: 'borya@example.com', role: 'Администратор', isActive: true },
    { id: 2, name: 'Мария Бананкина', email: 'maria@example.com', role: 'Пользователь', isActive: true },
    { id: 3, name: 'Сергей Почкин', email: 'sergey@example.com', role: 'Модератор', isActive: false },
    { id: 4, name: 'Роман Романыч', email: 'roman@example.com', role: 'Пользователь', isActive: true },
    { id: 5, name: 'Дмитрий Козлов', email: 'dmitr@example.com', role: 'Пользователь', isActive: false },
  ];

  const [users, setUsers] = useState(initialUsers);
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'Пользователь' });

  const handleDelete = (id) => {
    setUsers(users.filter(user => user.id !== id));
  };

  const handleToggleStatus = (id) => {
    setUsers(users.map(user => 
      user.id === id ? { ...user, isActive: !user.isActive } : user
    ));
  };

  const handleAddUser = () => {
    if (!newUser.name.trim() || !newUser.email.trim()) {
      alert('Заполните имя и email!');
      return;
    }

    const newUserObj = {
      id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      isActive: true
    };

    setUsers([...users, newUserObj]);
    setNewUser({ name: '', email: '', role: 'Пользователь' });
  };

  const activeUsersCount = users.filter(user => user.isActive).length;

  return (
    <div className="user-list">
      <div className="user-list-header">
        <h2>Список пользователей</h2>
        <div className="stats">
          Всего: {users.length} | Активных: {activeUsersCount}
        </div>
      </div>

     
      <div className="add-user-form">
        <h3>Добавить пользователя</h3>
        <div className="form-group">
          <input
            type="text"
            placeholder="Имя"
            value={newUser.name}
            onChange={(e) => setNewUser({...newUser, name: e.target.value})}
          />
          <input
            type="email"
            placeholder="Email"
            value={newUser.email}
            onChange={(e) => setNewUser({...newUser, email: e.target.value})}
          />
          <select
            value={newUser.role}
            onChange={(e) => setNewUser({...newUser, role: e.target.value})}
          >
            <option value="Пользователь">Пользователь</option>
            <option value="Модератор">Модератор</option>
            <option value="Администратор">Администратор</option>
          </select>
          <Button onClick={handleAddUser}>
            Добавить
          </Button>
        </div>
      </div>

     
      <div className="cards-container">
        {users.length > 0 ? (
          users.map(user => (
            <Card
              key={user.id}
              user={user}
              onDelete={handleDelete}
              onToggleStatus={handleToggleStatus}
            />
          ))
        ) : (
          <p className="empty-message">Нет пользователей</p>
        )}
      </div>

    
      <div className="actions">
        <Button 
          variant="primary"
          onClick={() => setUsers(users.filter(user => user.isActive))}
        >
          Только активные
        </Button>
        <Button 
          variant="secondary"
          onClick={() => setUsers(initialUsers)}
        >
          Сбросить
        </Button>
        {users.length > 0 && (
          <Button 
            variant="secondary"
            onClick={() => setUsers([])}
          >
            Очистить все
          </Button>
        )}
      </div>
    </div>
  );
}

function Card({ user, onDelete, onToggleStatus }) {
  const { id, name, email, role, isActive } = user;

  return (
    <div className={`card ${!isActive ? 'card-inactive' : ''}`}>
      <div className="card-header">
        <h3>{name}</h3>
        <span className={`status ${isActive ? 'active' : 'inactive'}`}>
          {isActive ? '✓ Активен' : '✗ Неактивен'}
        </span>
      </div>
      
      <div className="card-body">
        <p><strong>Email:</strong> {email}</p>
        <p><strong>Роль:</strong> {role}</p>
        <p><strong>ID:</strong> {id}</p>
      </div>
      
      <div className="card-footer">
        <Button 
          variant={isActive ? 'secondary' : 'primary'}
          onClick={() => onToggleStatus(id)}
        >
          {isActive ? 'Деактивировать' : 'Активировать'}
        </Button>
        
        <Button 
          variant="secondary"
          onClick={() => onDelete(id)}
        >
          Удалить
        </Button>
      </div>
    </div>
  );
}

function Button({ children, onClick, variant = 'primary' }) {
  return (
    <button 
      className={`btn btn-${variant}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default App;