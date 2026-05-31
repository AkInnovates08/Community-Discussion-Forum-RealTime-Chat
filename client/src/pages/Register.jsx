import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

function Register() {

  const navigate = useNavigate();

  const [form,setForm] = useState({
    name:"",
    email:"",
    password:""
  });

  const registerUser = async (e) => {
    e.preventDefault();

    try {

      await API.post(
        "/auth/register",
        form
      );

      navigate("/");

    } catch(err) {
      alert("Registration Failed");
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h2 className="auth-title">
          Create Account
        </h2>

        <form onSubmit={registerUser}>

          <input
            className="input"
            placeholder="Full Name"
            onChange={(e)=>
              setForm({
                ...form,
                name:e.target.value
              })
            }
          />

          <input
            className="input"
            placeholder="Email"
            onChange={(e)=>
              setForm({
                ...form,
                email:e.target.value
              })
            }
          />

          <input
            className="input"
            type="password"
            placeholder="Password"
            onChange={(e)=>
              setForm({
                ...form,
                password:e.target.value
              })
            }
          />

          <button
            className="auth-btn"
            type="submit"
          >
            Register
          </button>

        </form>

        <p
          style={{
            textAlign:"center",
            marginTop:"15px"
          }}
        >
          Already have account?
          <Link to="/">
            Login
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Register;