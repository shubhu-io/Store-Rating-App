import { useState } from 'react';
import axios from 'axios';
import logo from '../assets/logo.png';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const login = async () => {
    try {
      const res = await axios.post(
        'http://localhost:5500/auth/login',
        {
          email,
          password,
        }
      );

      localStorage.setItem(
        'user',
        JSON.stringify(res.data.user)
      );

      if (
        res.data.user?.role ===
        'admin'
      ) {
        window.location.href =
          '/admin';
      } else {
        window.location.href =
          '/stores';
      }
    } catch (error) {
      console.error(error);
      alert(
        'Invalid Email or Password'
      );
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: '100vh',
        background:
          'linear-gradient(135deg, #4f46e5, #7c3aed)',
      }}
    >
      <div
        className="card shadow-lg"
        style={{
          width: '450px',
          borderRadius: '20px',
          overflow: 'hidden',
          border: 'none',
        }}
      >
        <div
          style={{
            background:
              'linear-gradient(135deg,#2563eb,#7c3aed)',
            padding: '30px',
            textAlign: 'center',
            color: 'white',
          }}
        >
          <img
            src={logo}
            alt="Store Rating Logo"
            width="90"
            height="90"
            style={{
              marginBottom: '15px',
            }}
          />

          <h2
            style={{
              marginBottom: '10px',
            }}
          >
            Store Rating App
          </h2>

          <p
            style={{
              margin: 0,
              opacity: 0.9,
            }}
          >
            Welcome Back
          </p>
        </div>

        <div
          className="card-body"
          style={{
            padding: '30px',
          }}
        >
          <div className="mb-3">
            <label className="form-label">
              Email Address
            </label>

            <input
              type="email"
              className="form-control"
              placeholder="Enter Email"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
            />
          </div>

          <div className="mb-4">
            <label className="form-label">
              Password
            </label>

            <input
              type="password"
              className="form-control"
              placeholder="Enter Password"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
            />
          </div>

          <button
            className="btn btn-primary w-100"
            onClick={login}
          >
            Login
          </button>

          <div
            className="text-center mt-4"
          >
            <span>
              Don't have an account?
            </span>

            <a
              href="/register"
              style={{
                marginLeft: '6px',
                textDecoration:
                  'none',
                fontWeight: 'bold',
              }}
            >
              Register
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;