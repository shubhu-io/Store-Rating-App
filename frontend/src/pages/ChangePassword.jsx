import { useState } from 'react';
import axios from 'axios';
import logo from '../assets/logo.png';

function ChangePassword() {
  const [password, setPassword] =
    useState('');

  const user =
    JSON.parse(
      localStorage.getItem('user')
    ) || {};

  const changePassword = async () => {
    try {
      await axios.put(
        `http://localhost:5500/users/${user.id}/password`,
        {
          password,
        }
      );

      alert(
        'Password Updated Successfully'
      );

      setPassword('');
    } catch (error) {
      console.error(error);
      alert(
        'Failed To Update Password'
      );
    }
  };

  return (
    <div className="container mt-5">
      <div
        className="card shadow"
        style={{
          maxWidth: '500px',
          margin: 'auto',
        }}
      >
        <div className="card-body">
          <div className="text-center">
            <img
              src={logo}
              alt="logo"
              width="90"
            />

            <h2>
              Change Password
            </h2>
          </div>

          <input
            type="password"
            className="form-control mt-4"
            placeholder="New Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
          />

          <button
            className="btn btn-primary w-100 mt-3"
            onClick={changePassword}
          >
            Update Password
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChangePassword;