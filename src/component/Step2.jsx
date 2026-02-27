import { useState, useEffect } from "react";

function Step2({ formData, setFormData, nextStep, prevStep }) {
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const newErrors = {};

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email))
      newErrors.email = "Invalid email format";

    if (formData.password.length < 8)
      newErrors.password = "Password must be at least 8 characters";

    if (formData.confirmPassword !== formData.password)
      newErrors.confirmPassword = "Passwords do not match";

    setErrors(newErrors);
  }, [formData]);

  const isValid = Object.keys(errors).length === 0;

  return (
    <div>
      <h2>Account Details</h2>

      <input
        type="text"
        placeholder="Email"
        value={formData.email}
        onChange={(e) =>
          setFormData({ ...formData, email: e.target.value })
        }
      />
      <p className="error">{errors.email}</p>

      <div className="password-wrapper">
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          value={formData.password}
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
        />
        <span onClick={() => setShowPassword(!showPassword)}>
          👁
        </span>
      </div>
      <p className="error">{errors.password}</p>

      <input
        type={showPassword ? "text" : "password"}
        placeholder="Confirm Password"
        value={formData.confirmPassword}
        onChange={(e) =>
          setFormData({ ...formData, confirmPassword: e.target.value })
        }
      />
      <p className="error">{errors.confirmPassword}</p>

      <button onClick={prevStep}>Back</button>
      <button disabled={!isValid} onClick={nextStep}>
        Next
      </button>
    </div>
  );
}

export default Step2;