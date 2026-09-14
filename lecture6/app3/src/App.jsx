import Dashboard from "./Dashboard";
function App() {
  const employee = {
    name: "Rahul Sharma",
    department: "Engineering",
    leaveBalance: 12,
  };
  return (
    <div>
      <Dashboard employee={employee} />
    </div>
  );
}
export default App;