import { useState } from 'react';
import axios from 'axios';
import logo from '../assets/logo.png';

function AddStore() {
  const [store, setStore] = useState({
    name: '',
    email: '',
    address: '',
  });

  const addStore = async () => {
    try {
      await axios.post(
        'http://localhost:5500/stores',
        store
      );

      alert('Store Added Successfully');

      setStore({
        name: '',
        email: '',
        address: '',
      });
    } catch (error) {
      console.error(error);
      alert('Failed To Add Store');
    }
  };

  return (
    <div className="container mt-5">
      <div
        className="card shadow"
        style={{
          maxWidth: '600px',
          margin: 'auto',
        }}
      >
        <div className="card-body">
          <div className="text-center mb-4">
            <img
              src={logo}
              alt="logo"
              width="90"
            />

            <h2>Add Store</h2>
          </div>

          <input
            className="form-control mb-3"
            placeholder="Store Name"
            value={store.name}
            onChange={(e) =>
              setStore({
                ...store,
                name: e.target.value,
              })
            }
          />

          <input
            className="form-control mb-3"
            placeholder="Store Email"
            value={store.email}
            onChange={(e) =>
              setStore({
                ...store,
                email: e.target.value,
              })
            }
          />

          <textarea
            className="form-control mb-3"
            placeholder="Address"
            rows="3"
            value={store.address}
            onChange={(e) =>
              setStore({
                ...store,
                address:
                  e.target.value,
              })
            }
          />

          <button
            className="btn btn-success w-100"
            onClick={addStore}
          >
            Add Store
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddStore;