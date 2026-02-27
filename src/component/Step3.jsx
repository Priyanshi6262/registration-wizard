function Step3({ formData, prevStep, handleSubmit }) {
  return (
    <div>
      <h2>Review Information</h2>

      <p><strong>First Name:</strong> {formData.firstName}</p>
      <p><strong>Last Name:</strong> {formData.lastName}</p>
      <p><strong>DOB:</strong> {formData.dob}</p>
      <p><strong>Email:</strong> {formData.email}</p>

      <button onClick={prevStep}>Back</button>
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default Step3;