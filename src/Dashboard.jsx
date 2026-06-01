import { useContext } from "react";
import { Context } from "./context/Context";

function Dashboard() {

  const { user } = useContext(Context);

  return (
    <div>

      <h1>Dashboard</h1>

      <h2>
        Welcome {user.name}
      </h2>

      <div className="cards">

        <div className="card">
          <h3>Total Students</h3>
          <p>120</p>
        </div>

        <div className="card">
          <h3>Active Courses</h3>
          <p>8</p>
        </div>

        <div className="card">
          <h3>Top Performers</h3>
          <p>15</p>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;