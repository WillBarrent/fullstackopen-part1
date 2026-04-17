const Course = ({ course }) => {
  return (
    <div>
      <Header course={course.name} />
      <Content parts={course.parts} />
      <Total parts={course.parts} />
    </div>
  );
};

const Header = (props) => {
  return <h1>{props.course}</h1>;
};

const Content = ({ parts }) => {
  return (
    <>
      {parts.map((part) => (
        <Part part={part} />
      ))}
    </>
  );
};

const Part = (props) => {
  return (
    <p>
      {props.part["name"]} {props.part["exercises"]}
    </p>
  );
};

const Total = ({ parts }) => {
  let sum = parts.reduce((sum, value) => sum + value["exercises"], 0);

  return <p>Number of exercises {sum}</p>;
};

export default Course;
