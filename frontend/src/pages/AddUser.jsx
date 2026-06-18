import { useState } from 'react';
import axios from 'axios';
import logo from '../assets/logo.png';

function AddUser() {
  const [user, setUser] = useState({
    name: '',
    email: '',
    password: '',
    address: '',
    role: 'user',
  });

  const addUser = async () => {
    try {
      await axios.post(
        'http://localhost:5500/users',
        user
      );

      alert('User Added Successfully');

      setUser({
        name: '',
        email: '',
        password: '',
        address: '',
        role: 'user',
      });
    } catch (error) {
      console.error(error);
      alert('Failed To Add User');
    }
  };

  return (
    <div className="container mt-5">
      <div
        className="card shadow"
        style={{
          maxWidth: '700px',
          margin: 'auto',
        }}
      >
        <div className="card-body">
          <div className="text-center mb-4">
            <img
              src={logo}
              alt="logo"
              width="100"
            />

            <h2>Add User</h2>
          </div>

          <input
            className="form-control mb-3"
            placeholder="Full Name"
            value={user.name}
            onChange={(e) =>
              setUser({
                ...user,
                name: e.target.value,
              })
            }
          />

          <input
            className="form-control mb-3"
            placeholder="Email"
            value={user.email}
            onChange={(e) =>
              setUser({
                ...user,
                email: e.target.value,
              })
            }
          />

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Password"
            value={user.password}
            onChange={(e) =>
              setUser({
                ...user,
                password:
                  e.target.value,
              })
            }
          />

          <textarea
            className="form-control mb-3"
            placeholder="Address"
            rows="3"
            value={user.address}
            onChange={(e) =>
              setUser({
                ...user,
                address:
                  e.target.value,
              })
            }
          />

          <select
            className="form-select mb-3"
            value={user.role}
            onChange={(e) =>
              setUser({
                ...user,
                role: e.target.value,
              })
            }
          >
            <option value="user">
              User
            </option>

            <option value="admin">
              Admin
            </option>

            <option value="owner">
              Store Owner
            </option>
          </select>

          <button
            className="btn btn-primary w-100"
            onClick={addUser}
          >
            Add User
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddUser;