function StudentProfile() {
  return (
    <article className="article-page">
      <div className="article-card">
        <header className="article-header">
          <p className="article-tag">Student Profile</p>
          <h1>Academic Overview</h1>
        </header>

        <div className="article-content">
          <div className="article-row">
            <span>Name</span>
            <strong>Ayush</strong>
          </div>
          <div className="article-row">
            <span>Course</span>
            <strong>B.Sc</strong>
          </div>
          <div className="article-row">
            <span>Percentage</span>
            <strong>80%</strong>
          </div>
        </div>
      </div>
    </article>
  );
}
export default StudentProfile;