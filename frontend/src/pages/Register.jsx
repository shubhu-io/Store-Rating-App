import { useState } from 'react';
import axios from 'axios';

function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    address: '',
  });

  const register = async () => {
    try {
      await axios.post(
        'http://localhost:5500/auth/register',
        form
      );

      alert('Registration Successful');

      window.location.href = '/';
    } catch (err) {
      alert('Registration Failed');
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background:
          'linear-gradient(135deg,#4f46e5,#06b6d4)',
      }}
    >
      <div
        className="card shadow-lg"
        style={{
          width: '500px',
          border: 'none',
          borderRadius: '20px',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            background:
              'linear-gradient(135deg,#2563eb,#7c3aed)',
            color: 'white',
            textAlign: 'center',
            padding: '30px',
          }}
        >
          <h1>🚀</h1>

          <h2>Create Account</h2>

          <p>
            Join Store Rating App
          </p>
        </div>

        <div
          style={{
            padding: '30px',
          }}
        >
          <div className="mb-3">
            <label>
              Full Name
            </label>

            <input
              type="text"
              className="form-control"
              placeholder="Enter full name"
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
            />
          </div>

          <div className="mb-3">
            <label>
              Email
            </label>

            <input
              type="email"
              className="form-control"
              placeholder="Enter email"
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
            />
          </div>

          <div className="mb-3">
            <label>
              Password
            </label>

            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
              onChange={(e) =>
                setForm({
                  ...form,
                  password:
                    e.target.value,
                })
              }
            />
          </div>

          <div className="mb-4">
            <label>
              Address
            </label>

            <input
              type="text"
              className="form-control"
              placeholder="Enter address"
              onChange={(e) =>
                setForm({
                  ...form,
                  address:
                    e.target.value,
                })
              }
            />
          </div>

          <button
            className="btn btn-success w-100"
            onClick={register}
          >
            Create Account
          </button>

          <div
            style={{
              textAlign:
                'center',
              marginTop:
                '20px',
            }}
          >
            Already have an account?

            <a
              href="/"
              style={{
                marginLeft:
                  '5px',
              }}
            >
              Login
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;