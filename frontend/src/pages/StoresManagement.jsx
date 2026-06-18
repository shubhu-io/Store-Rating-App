import { useEffect, useState } from 'react';
import axios from 'axios';
import logo from '../assets/logo.png';

function StoresManagement() {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadStores();
  }, []);

  const loadStores = async () => {
    try {
      const res = await axios.get(
        'http://localhost:5500/stores'
      );

      setStores(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const filteredStores = stores.filter(
    (store) =>
      store.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      store.email
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      store.address
        .toLowerCase()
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
              color: 'white',
              margin: 0,
            }}
          >
            Store Management
          </h2>
        </div>

        <a
          href="/admin"
          className="btn btn-light"
        >
          Dashboard
        </a>
      </div>

      <div className="card shadow mt-4 border-0">
        <div className="card-body">
          <input
            type="text"
            className="form-control"
            placeholder="Search Store..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>
      </div>

      <div className="card shadow mt-4 border-0">
        <div className="card-body">
          <h4>🏪 Stores List</h4>

          <div className="table-responsive mt-3">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Store Name</th>
                  <th>Email</th>
                  <th>Address</th>
                </tr>
              </thead>

              <tbody>
                {filteredStores.map(
                  (store) => (
                    <tr key={store.id}>
                      <td>
                        {store.id}
                      </td>

                      <td>
                        {store.name}
                      </td>

                      <td>
                        {store.email}
                      </td>

                      <td>
                        {store.address}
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

export default StoresManagement;