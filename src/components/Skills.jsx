import React from "react";

const Skills = () => {
  return (
    <div className="container md:m-top mt-5" id="skills">
      <div>
        <h3 className="text-center fw-bold">Skills</h3>

        <div className="mt-5 skills">
          <h5 className="text-center mb-3">Frontend Development</h5>
          <div className="d-flex justify-content-center gap-4 mb-4 flex-wrap">
            <p className="text-center align-content-center">HTML & CSS</p>
            <p className="text-center align-content-center">JavaScript</p>
            <p className="text-center align-content-center">React.Js</p>
            <p className="text-center align-content-center">Bootstrap</p>
            <p className="text-center align-content-center">Tailwind CSS</p>
          </div>

          <h5 className="text-center mb-3">Backend Development</h5>
          <div className="d-flex justify-content-center gap-4 mb-4 flex-wrap">
            <p className="text-center align-content-center">Node Js</p>
            <p className="text-center align-content-center">Express Js</p>
            <p className="text-center align-content-center">MongoDB</p>
            <p className="text-center align-content-center">REST APIs</p>
          </div>

          <h5 className="text-center mb-3">State Management & Tools</h5>
          <div className="d-flex justify-content-center gap-4 mb-4 flex-wrap">
            <p className="text-center align-content-center">Redux</p>
            <p className="text-center align-content-center">Git & GitHub</p>
            <p className="text-center align-content-center">VS Code</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
