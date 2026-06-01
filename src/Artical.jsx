import { useEffect, useState } from "react";
export default function Artical() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );
        const data = await response.json();
        setStudents(data);
      } catch (error) {
        console.error("Error fetching data", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);
// Article comment test
  if (loading) {
    return <div>data is loading..................</div>;
  }

  return (
    <div>
      <h1>studentlist</h1>

      {students.map((student) => (
        <div key={student.id}>{student.name}</div>
      ))}
    </div>
  );
}
