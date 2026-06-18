import { useEffect, useState } from 'react';
import axios from 'axios';
import logo from '../assets/logo.png';

function AdminDashboard() {
  const [data, setData] = useState({});

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const res = await axios.get(
        'http://localhost:5500/admin/dashboard'
      );

      setData(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const logout = () => {
    localStorage.clear();
    window.location.href = '/';
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f4f7fc',
        padding: '30px',
      }}
    >
      {/* Navbar */}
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
            alt="Logo"
            width="55"
          />

          <h2
            style={{
              margin: 0,
              color: 'white',
            }}
          >
            Admin Dashboard
          </h2>
        </div>

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>
      </div>

      {/* Welcome Card */}
      <div
        className="card shadow-sm mb-4"
        style={{
          borderRadius: '15px',
          border: 'none',
        }}
      >
        <div className="card-body">
          <h3>
            Welcome Admin 👋
          </h3>

          <p
            style={{
              color: '#6b7280',
              marginBottom: 0,
            }}
          >
            Monitor users, stores and ratings
            from one place.
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row g-4">
        <div className="col-md-4">
          <div
            className="card shadow border-0 h-100"
            style={{
              borderRadius: '15px',
            }}
          >
            <div className="card-body text-center">
              <h5
                style={{
                  color: '#6b7280',
                }}
              >
                Total Users
              </h5>

              <h1
                style={{
                  color: '#2563eb',
                  fontWeight: 'bold',
                }}
              >
                {data.totalUsers || 0}
              </h1>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div
            className="card shadow border-0 h-100"
            style={{
              borderRadius: '15px',
            }}
          >
            <div className="card-body text-center">
              <h5
                style={{
                  color: '#6b7280',
                }}
              >
                Total Stores
              </h5>

              <h1
                style={{
                  color: '#16a34a',
                  fontWeight: 'bold',
                }}
              >
                {data.totalStores || 0}
              </h1>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div
            className="card shadow border-0 h-100"
            style={{
              borderRadius: '15px',
            }}
          >
            <div className="card-body text-center">
              <h5
                style={{
                  color: '#6b7280',
                }}
              >
                Total Ratings
              </h5>

              <h1
                style={{
                  color: '#dc2626',
                  fontWeight: 'bold',
                }}
              >
                {data.totalRatings || 0}
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* Overview Section */}
      <div
        className="card shadow mt-5 border-0"
        style={{
          borderRadius: '15px',
        }}
      >
        <div className="card-body">
          <h4>
            📊 System Overview
          </h4>

          <hr />

          <div className="row">
            <div className="col-md-4">
              <p>
                👥 Users
              </p>

              <h3>
                {data.totalUsers || 0}
              </h3>
            </div>

            <div className="col-md-4">
              <p>
                🏪 Stores
              </p>

              <h3>
                {data.totalStores || 0}
              </h3>
            </div>

            <div className="col-md-4">
              <p>
                ⭐ Ratings
              </p>

              <h3>
                {data.totalRatings || 0}
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          textAlign: 'center',
          marginTop: '30px',
          color: '#6b7280',
        }}
      >
        © 2026 Store Rating App
      </div>
    </div>
  );
}

export default AdminDashboard;