import { Link } from "react-router-dom";

function Profile() {
  return (
    <div>
      <h2>User Profile</h2>
      <p>Name: (coming soon)</p>
      <p>Email: (coming soon)</p>
      <Link to="/dashboard">Back to Dashboard</Link>
    </div>
  );
}

export default Profile;