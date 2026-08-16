import React, { useState } from "react";

//internal import
import "./styles.scss";

function Register({ formRef }) {
  const [submit, setSubmit] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmit((currentSubmit) => !currentSubmit);
  };

  return (
    <>
      <div className="register-form" id="register" ref={formRef}>
        <h2>Kindly fill out this form to get registered on our site.</h2>

        <form className="form" onSubmit={handleSubmit} noValidate>
          <fieldset>
            <legend>Personal Information</legend>
            <section>
              <label htmlFor="firstName">First Name</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                required
                placeholder="e.g. Dani"
              />
            </section>
            <section>
              <label htmlFor="lastName">Second Name</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                required
                placeholder="e.g. Shitu"
              />
            </section>
            <section>
              <label htmlFor="dob">Date of Birth</label>
              <input type="date" id="dob" name="dob" required />
            </section>
            <section>
              <label htmlFor="age">Age</label>
              <input
                type="number"
                id="age"
                name="age"
                required
                placeholder="e.g. 8"
              />
            </section>
            <div className="gender-options">
              <p>Gender</p>
              <div className="gender-selection">
                <section>
                  <label htmlFor="male">
                    <span>Male</span>
                    <input
                      type="radio"
                      id="male"
                      name="gender"
                      value="Male"
                      required
                    />
                  </label>
                </section>
                <section>
                  <label htmlFor="female">
                    <span>Female</span>
                    <input
                      type="radio"
                      id="female"
                      name="gender"
                      value="Female"
                      required
                    />
                  </label>
                </section>
              </div>
            </div>
            <section>
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="example@gmail.com"
                required
              />
            </section>
            <section>
              <label htmlFor="password">Password</label>
              <input type="password" id="password" name="password" required />
            </section>
            <section>
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                required
              />
            </section>
            <button type="submit" aria-live="polite">
              {submit ? "Submitted" : "Submit"}
            </button>
          </fieldset>
        </form>
      </div>
    </>
  );
}

export default Register;
