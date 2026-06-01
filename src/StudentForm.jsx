export default function StudentForm() {
  function handleSubmit(event) {
    event.preventDefault();
    alert("New student appears in the list");
  }

  function handleReset() {
    alert("Form cleared");
  }

  return (
    <div className="student-form-wrapper">
      <form className="student-form-card" onSubmit={handleSubmit}>
        <div className="form-heading">
          <h2>Student Enrollment</h2>
          <p>Add a new student and assign the correct course for their profile.</p>
        </div>

        <div className="form-group">
          <label htmlFor="student-name">Full name</label>
          <input id="student-name" type="text" placeholder="Enter your name" />
        </div>

        <div className="form-group">
          <label htmlFor="student-email">Email address</label>
          <input id="student-email" type="email" placeholder="Enter your email" />
        </div>

        <div className="form-group">
          <label htmlFor="student-phone">Phone number</label>
          <input id="student-phone" type="text" placeholder="Enter your phone number" />
        </div>

        <div className="form-group">
          <label htmlFor="student-course">Select course</label>
          <select id="student-course">
            <option>BCA</option>
            <option>B.Sc IT</option>
            <option>MCA</option>
            <option>B.Tech</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="student-form-button submit-button">
            Submit
          </button>
          <button type="reset" className="student-form-button reset-button" onClick={handleReset}>
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}