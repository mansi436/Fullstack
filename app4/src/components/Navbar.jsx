function Navbar({ user, enrolledCount }) {
  return (
    <div>
      <h2>SKILLNEST - ONLINE LEARNING PLATFORM</h2>

      <br />

      <p>Welcome, {user.name}</p>

      <p>
        Program: {user.program}
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        Enrolled: {enrolledCount}
      </p>

      <br />
    </div>
  );
}

export default Navbar;