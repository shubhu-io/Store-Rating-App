import { useState } from 'react';
import axios from 'axios';
import logo from '../assets/logo.png';

function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    address: '',
  });

  const register = async () => {
    const { name, email, password, address } =
      form;

    // Name Validation
    if (
      name.length < 20 ||
      name.length > 60
    ) {
      alert(
        'Name must be between 20 and 60 characters'
      );
      return;
    }

    // Email Validation
    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      alert('Invalid Email');
      return;
    }

    // Password Validation
    const passwordRegex =
      /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/;

    if (
      !passwordRegex.test(password)
    ) {
      alert(
        'Password must be 8-16 characters and contain at least one uppercase letter and one special character'
      );
      return;
    }

    // Address Validation
    if (address.length > 400) {
      alert(
        'Address cannot exceed 400 characters'
      );
      return;
    }

    try {
      await axios.post(
        'http://localhost:5500/auth/register',
        form
      );

      alert(
        'Registration Successful'
      );

      window.location.href = '/';
    } catch (error) {
      console.error(error);
      alert(
        'Registration Failed'
      );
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
          borderRadius: '20px',
          overflow: 'hidden',
          border: 'none',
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
          <img
            src={logo}
            alt="logo"
            width="120"
            style={{
              marginBottom: '15px',
            }}
          />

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
              placeholder="Enter Full Name"
              value={form.name}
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
              placeholder="Enter Email"
              value={form.email}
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
              placeholder="Enter Password"
              value={form.password}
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

            <textarea
              className="form-control"
              rows="3"
              placeholder="Enter Address"
              value={form.address}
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
                textDecoration:
                  'none',
                fontWeight:
                  'bold',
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