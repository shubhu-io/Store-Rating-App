import { useState } from 'react';
import logo from '../assets/logo.png';

function StoreOwnerDashboard() {
  const [ratings] = useState([
    {
      user: 'Shubham',
      rating: 5,
    },
    {
      user: 'Amit',
      rating: 4,
    },
    {
      user: 'Rahul',
      rating: 5,
    },
  ]);

  const average =
    ratings.reduce(
      (sum, item) =>
        sum + item.rating,
      0
    ) / ratings.length;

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
              margin: 0,
              color: 'white',
            }}
          >
            Store Owner Dashboard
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
        <div className="card-body text-center">
          <h3>
            ⭐ Average Rating
          </h3>

          <h1
            style={{
              color: '#16a34a',
            }}
          >
            {average.toFixed(1)}
          </h1>
        </div>
      </div>

      <div className="card shadow mt-4 border-0">
        <div className="card-body">
          <h4>
            👥 Users Ratings
          </h4>

          <table className="table table-hover mt-3">
            <thead>
              <tr>
                <th>User</th>
                <th>Rating</th>
              </tr>
            </thead>

            <tbody>
              {ratings.map(
                (item, index) => (
                  <tr key={index}>
                    <td>
                      {item.user}
                    </td>

                    <td>
                      ⭐ {item.rating}
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default StoreOwnerDashboard;