import { useState, useEffect } from "react";

function Step1({ formData, setFormData, nextStep }) {
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const newErrors = {};
    if (!formData.firstName) newErrors.firstName = "First Name is required";
    if (!formData.lastName) newErrors.lastName = "Last Name is required";
    if (!formData.dob) newErrors.dob = "Date of Birth is required";
    setErrors(newErrors);
  }, [formData]);

  const isValid = Object.keys(errors).length === 0;

  return (
    <div>
      <h2>Personal Information</h2>

      <input
        type="text"
        placeholder="First Name"
        value={formData.firstName}
        onChange={(e) =>
          setFormData({ ...formData, firstName: e.target.value })
        }
      />
      <p className="error">{errors.firstName}</p>

      <input
        type="text"
        placeholder="Last Name"
        value={formData.lastName}
        onChange={(e) =>
          setFormData({ ...formData, lastName: e.target.value })
        }
      />
      <p className="error">{errors.lastName}</p>

      <input
        type="date"
        value={formData.dob}
        onChange={(e) =>
          setFormData({ ...formData, dob: e.target.value })
        }
      />
      <p className="error">{errors.dob}</p>

      <button disabled={!isValid} onClick={nextStep}>
        Next
      </button>
    </div>
  );
}

export default Step1;