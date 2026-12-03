const Education = () => {
  return (
    <div>
      <div className="edu-box md:m-top mt-5">
        <h3 className="fw-bold text-center">Education</h3>
        <p className="text-center about-p mb-3">
          My academic background and learning journey
        </p>

        <div className="edu-warp d-flex flex-column flex-lg-row gap-3">
          <div className="edu border border-2 p-4 rounded">
            <h6 className="edu-badge">Degree</h6>
            <h4 className="fw-bold">B.Sc. Visual Communication</h4>
            <p className="mb-1">Jamal Mohamed College, Tiruchirappalli</p>
            <p className="fs-7 about-p">
              Developed creative thinking, visual design & communication skills.
            </p>
          </div>
          <div className="edu border border-2 p-4 rounded">
            <h6 className="edu-badge">Higher Secondary</h6>
            <h4 className="fw-bold">Computer Science</h4>
            <p className="mb-1">
              R.C. Higher Secondary School, Tiruchirappalli
            </p>
            <p className="fs-7 about-p">
              Built an initial foundation in computer science and technology.
            </p>
          </div>
          <div className="edu border border-2 p-4 rounded">
            <h6 className="edu-badge">Professional Training</h6>
            <h4 className="fw-bold">MERN Stack Develpment</h4>
            <p className="mb-1">SLA - Professional Training, Chennai</p>
            <p className="fs-7 about-p">
              Practical training in frontend & backend web development.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;
