import EmployeeSection from "./EmployeeSection"

const Dashboard = ({ employee }) => {
  return (
    <div>
      <EmployeeSection employee={employee} />
    </div>
  )
}

export default Dashboard