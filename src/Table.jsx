
import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

const Parent = () => {
    // مصفوفة البلاد (تأكد من وجودها)
    const countries = [
        { value: "eg", label: "Egypt" },
        { value: "sa", label: "Saudi Arabia" },
        { value: "us", label: "USA" }
    ];

    const initialValues = {
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
        gender: "",
        country: "",
        terms: false,
    };

    const validationSchema = Yup.object({
        firstName: Yup.string().max(15, "first name must be less than 15 char").required("first name is required"),
        lastName: Yup.string().max(15, "last name must be less than 15 char").required("last name is required"),
        email: Yup.string().email("invalid email address").required("is required"),
        password: Yup.string().min(6, "password must be at least 6 chars").required("is required"),
        confirmPassword: Yup.string().oneOf([Yup.ref("password"), null], "passwords must match").required("is required"),
        gender: Yup.string().oneOf(["male", "female"], "select a gender").required("is required"),
        terms: Yup.boolean().oneOf([true], "you must accept"),
    });

    const handleSubmit = (values, { setSubmitting }) => {
        console.log("Form Data:", values);
        setSubmitting(false);
    };

    return (
        <div>
            <h2>sign up form</h2>
            <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
            >
                {({ isSubmitting }) => (
                    <Form>
                        {/* First Name */}
                        <div style={{maxWidth: "400px", margin: "5px auto", padding: "20px",  borderRadius: "8px" }}>
                            <label htmlFor="firstName">First Name</label>
                            <Field name="firstName" placeholder="Enter first name" />
                            <div style={{ color: "red" , fontSize: 12 }}>
                                <ErrorMessage name="firstName" />
                            </div>
                        </div>

                        {/* Last Name */}
                        <div style={{ maxWidth: "400px", margin: "5px auto", padding: "20px",  borderRadius: "8px" }}>
                            <label htmlFor="lastName">Last Name</label>
                            <Field name="lastName" placeholder="Last name" />
                            <div style={{ color: "#d00", fontSize: 12 }}>
                                <ErrorMessage name="lastName" />
                            </div>
                        </div>

                        {/* Email */}
                        <div style={{ maxWidth: "400px", margin: "5px auto", padding: "20px",  borderRadius: "8px"  }}>
                            <label htmlFor="email">Email</label>
                            <Field name="email" type="email" placeholder="you@example.com" />
                            <div style={{ color: "#d00", fontSize: 12 }}>
                                <ErrorMessage name="email" />
                            </div>
                        </div>

                        {/* Password */}
                        <div style={{  maxWidth: "400px", margin: "5px auto", padding: "20px",  borderRadius: "8px"  }}>
                            <label htmlFor="password">Password</label>
                            <Field name="password" type="password" placeholder="Password" />
                            <div style={{ color: "#d00", fontSize: 12 }}>
                                <ErrorMessage name="password" />
                            </div>
                        </div>

                        {/* Confirm Password */}
                        <div style={{  maxWidth: "400px", margin: "5px auto", padding: "20px",  borderRadius: "8px"  }}>
                            <label htmlFor="confirmPassword">Confirm Password</label>
                            <Field name="confirmPassword" type="password" placeholder="Confirm password" />
                            <div style={{ color: "#d00", fontSize: 12 }}>
                                <ErrorMessage name="confirmPassword" />
                            </div>
                        </div>

                        {/* Gender */}
                        <div style={{ maxWidth: "400px", margin: "5px auto", padding: "20px",  borderRadius: "8px"  }}>
                            <label>Gender</label>
                            <div>
                                <label>
                                    <Field type="radio" name="gender" value="male" /> Male
                                </label>
                                <label style={{ marginLeft: 12 }}>
                                    <Field type="radio" name="gender" value="female" /> Female
                                </label>
                            </div>
                            <div style={{ color: "#d00", fontSize: 12 }}>
                                <ErrorMessage name="gender" />
                            </div>
                        </div>

                        {/* Country */}
                        <div style={{  maxWidth: "400px", margin: "5px auto", padding: "20px",  borderRadius: "8px" }}>
                            <label htmlFor="country">Country</label>
                            <Field name="country" as="select">
                                <option value="">Select Country</option>
                                {countries.map((c) => (
                                    <option key={c.value} value={c.value}>
                                        {c.label}
                                    </option>
                                ))}
                            </Field>
                            <div style={{ color: "#d00", fontSize: 12 }}>
                                <ErrorMessage name="country" />
                            </div>
                        </div>
                            
                        {/* Terms and Conditions */}
                        <div style={{ maxWidth: "400px", margin: "5px auto", padding:"10px" }}>
                          <label>
                               <Field type="checkbox" name="terms" /> I accept the terms and conditions
                         </label>
                             <div style={{ color: "#d00", fontSize: 12 }}>
                                 <ErrorMessage name="terms" />
                             </div>
                  </div>



                        <button style={{width: "30%", padding: "12px", background: "#007bff", color: "white", border: "none", borderRadius: "5px", fontWeight: "bold"}}  type="submit" disabled={isSubmitting}  
                       >
                            {isSubmitting ? "Loading..." : "Submit"}
                        </button>
                    </Form>
                )}
            </Formik>
        </div>
    );
};

export default Parent;