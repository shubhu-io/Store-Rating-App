import { useEffect, useState } from 'react';
import axios from 'axios';

function Stores() {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedRatings, setSelectedRatings] =
    useState({});

  const [averages, setAverages] =
    useState({});

  const [loading, setLoading] =
    useState(true);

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

      alert('Rating Submitted');
    } catch (error) {
      console.error(error);
      alert('Failed');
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
        )
    );

  if (loading) {
    return (
      <h2 className="loading">
        Loading Stores...
      </h2>
    );
  }

  return (
    <div className="page-container">
      <div className="navbar-custom">
        <h2>🏪 Store Rating App</h2>

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>
      </div>

      <h4
        style={{
          marginBottom: '20px',
        }}
      >
        Welcome{' '}
        {user.name || 'User'}
      </h4>

      <input
        type="text"
        placeholder="Search Store..."
        className="search-box"
        value={search}
        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }
      />

      {filteredStores.map(
        (store) => (
          <div
            key={store.id}
            className="store-card"
          >
            <div className="store-name">
              {store.name}
            </div>

            <div className="store-info">
              📧 {store.email}
            </div>

            <div className="store-info">
              📍 {store.address}
            </div>

            <div className="average-rating">
              ⭐ Average Rating:
              {' '}
              {averages[
                store.id
              ] || 0}
            </div>

            <div className="rating-box">
              <select
                className="form-select"
                style={{
                  width:
                    '150px',
                }}
                onChange={(e) =>
                  setSelectedRatings(
                    {
                      ...selectedRatings,
                      [store.id]:
                        Number(
                          e.target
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
                      store.id
                    ] || 1
                  )
                }
              >
                Submit Rating
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
}

export default Stores;