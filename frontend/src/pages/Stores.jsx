import { useEffect, useState } from 'react';
import axios from 'axios';
import logo from '../assets/logo.png';

function Stores() {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedRatings, setSelectedRatings] = useState({});
  const [averages, setAverages] = useState({});
  const [loading, setLoading] = useState(true);

  const user =
    JSON.parse(
      localStorage.getItem('user')
    ) || {};

  useEffect(() => {
    loadStores();
  }, []);

  const loadStores = async () => {
    try {
      const res = await axios.get(
        'http://localhost:5500/stores'
      );

      setStores(res.data);

      res.data.forEach((store) => {
        loadAverage(store.id);
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const loadAverage = async (
    storeId
  ) => {
    try {
      const res = await axios.get(
        `http://localhost:5500/ratings/average/${storeId}`
      );

      setAverages((prev) => ({
        ...prev,
        [storeId]:
          res.data.averageRating || 0,
      }));
    } catch (error) {
      console.error(error);
    }
  };

  const submitRating = async (
    storeId,
    rating
  ) => {
    try {
      await axios.post(
        'http://localhost:5500/ratings',
        {
          userId: user.id || 1,
          storeId,
          rating,
        }
      );

      await loadAverage(storeId);

      alert(
        'Rating Submitted Successfully'
      );
    } catch (error) {
      console.error(error);
      alert(
        'Failed To Submit Rating'
      );
    }
  };

  const logout = () => {
    localStorage.clear();
    window.location.href = '/';
  };

  const filteredStores =
    stores.filter((store) =>
      store.name
        .toLowerCase()
        .includes(
          search.toLowerCase()
        ) ||
      store.address
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  if (loading) {
    return (
      <div className="text-center mt-5">
        <h2>
          Loading Stores...
        </h2>
      </div>
    );
  }

  return (
    <div className="page-container">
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
            Store Rating App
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
        }}
      >
        <div className="card-body">
          <h4>
            Welcome,
            {' '}
            {user.name ||
              'User'}
            👋
          </h4>

          <p
            style={{
              color: '#6b7280',
              marginBottom: 0,
            }}
          >
            Search stores and
            submit ratings.
          </p>
        </div>
      </div>

      {/* Search */}

      <input
        type="text"
        className="search-box"
        placeholder="🔍 Search by Store Name or Address"
        value={search}
        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }
      />

      {/* Store Cards */}

      {filteredStores.length ===
      0 ? (
        <div className="text-center mt-4">
          <h4>
            No Stores Found
          </h4>
        </div>
      ) : (
        filteredStores.map(
          (store) => (
            <div
              key={store.id}
              className="store-card"
            >
              <div className="row">
                <div className="col-md-8">
                  <h3 className="store-name">
                    🏪 {store.name}
                  </h3>

                  <p className="store-info">
                    📧{' '}
                    {store.email}
                  </p>

                  <p className="store-info">
                    📍{' '}
                    {store.address}
                  </p>

                  <p className="average-rating">
                    ⭐ Average
                    Rating:
                    {' '}
                    <strong>
                      {averages[
                        store.id
                      ] || 0}
                    </strong>
                  </p>
                </div>

                <div className="col-md-4 d-flex align-items-center justify-content-end">
                  <div className="rating-box">
                    <select
                      className="form-select"
                      onChange={(e) =>
                        setSelectedRatings(
                          {
                            ...selectedRatings,
                            [store.id]:
                              Number(
                                e
                                  .target
                                  .value
                              ),
                          }
                        )
                      }
                    >
                      <option value="1">
                        1 Star
                      </option>
                      <option value="2">
                        2 Stars
                      </option>
                      <option value="3">
                        3 Stars
                      </option>
                      <option value="4">
                        4 Stars
                      </option>
                      <option value="5">
                        5 Stars
                      </option>
                    </select>

                    <button
                      className="rating-btn"
                      onClick={() =>
                        submitRating(
                          store.id,
                          selectedRatings[
                            store
                              .id
                          ] || 1
                        )
                      }
                    >
                      Submit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )
        )
      )}
    </div>
  );
}

export default Stores;