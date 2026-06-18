import { useEffect, useState } from 'react';
import axios from 'axios';
import logo from '../assets/logo.png';

function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const res = await axios.get(
        'http://localhost:5500/users'
      );

      setUsers(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteUser = async (id) => {
    const confirmDelete = window.confirm(
      'Delete this user?'
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:5500/users/${id}`
      );

      loadUsers();

      alert('User Deleted');
    } catch (error) {
      console.error(error);
      alert('Delete Failed');
    }
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      user.email
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      user.role
        ?.toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f4f7fc',
        padding: '30px',
      }}
    >
      {/* Header */}

      <div className="navbar-custom">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <img
            src={logo}
            alt="logo"
            width="55"
          />

          <h2
            style={{
              margin: 0,
              color: 'white',
            }}
          >
            User Management
          </h2>
        </div>

        <a
          href="/admin"
          className="btn btn-light"
        >
          Dashboard
        </a>
      </div>

      {/* Search */}

      <div
        className="card shadow border-0 mt-4"
        style={{
          borderRadius: '15px',
        }}
      >
        <div className="card-body">
          <input
            type="text"
            className="form-control"
            placeholder="Search User..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>
      </div>

      {/* Table */}

      <div
        className="card shadow border-0 mt-4"
        style={{
          borderRadius: '15px',
        }}
      >
        <div className="card-body">
          <h4 className="mb-4">
            👥 Users List
          </h4>

          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Address</th>
                  <th>Role</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map(
                  (user) => (
                    <tr key={user.id}>
                      <td>{user.id}</td>

                      <td>{user.name}</td>

                      <td>
                        {user.email}
                      </td>

                      <td>
                        {user.address}
                      </td>

                      <td>
                        <span className="badge bg-primary">
                          {user.role}
                        </span>
                      </td>

                      <td>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() =>
                            deleteUser(
                              user.id
                            )
                          }
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Users;