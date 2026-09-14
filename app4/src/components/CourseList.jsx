import StudentProfileProp from "./StudentProfileProp";
import StudentProfileContext from "./StudentProfileContext";

function CourseList({ user, enrolledCount, setEnrolledCount }) {
  const courses = [
    { id: 1, name: "React Basics", price: 999 },
    { id: 2, name: "Node.js Essentials", price: 1199 },
    { id: 3, name: "UI/UX Design", price: 799 },
  ];

  return (
    <div>
      {courses.map((course) => (
        <div key={course.id}>
          <p>
            {course.name} - ₹{course.price}
          </p>

          <button
            onClick={() => setEnrolledCount(enrolledCount + 1)}
          >
            Enroll
          </button>

          <br />
          <br />
        </div>
      ))}

      <StudentProfileProp user={user} />

      <hr />

      <StudentProfileContext />
    </div>
  );
}

export default CourseList;