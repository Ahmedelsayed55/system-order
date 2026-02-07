import { Formik, Form, Field, ErrorMessage } from "formik";
import { Link } from "react-router-dom";
import * as Yup from "yup";

 const Login = ()=> {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b1220] text-white">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-semibold text-center mb-10">
          Log In
        </h1>

        <Formik
          initialValues={{
            identifier: "",
            password: "",
          }}
          validationSchema={Yup.object({
            identifier: Yup.string()
              .required("Email or Username is required"),
            password: Yup.string()
              .min(6, "Password must be at least 6 characters")
              .required("Password is required"),
          })}
          onSubmit={(values) => {
            console.log("LOGIN DATA 👉", values);
            // هنا API
          }}
        >
         
            <Form className="px-1">
              {/* Email / Username */}
              <div className="mb-8">
                <Field
                  name="identifier"
                  type="text"
                  placeholder="Email or Username"
                  className="w-full px-2 bg-transparent border-b border-gray-400 focus:border-indigo-500 outline-none py-2 placeholder-gray-400"
                />
                <ErrorMessage
                  name="identifier"
                  component="p"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Password */}
              <div className="mb-10">
                <Field
                  name="password"
                  type="password"
                  placeholder="Password"
                  className="w-full px-2 bg-transparent border-b border-gray-400 focus:border-indigo-500 outline-none py-2 placeholder-gray-400"
                />
                <ErrorMessage
                  name="password"
                  component="p"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 transition py-3 font-semibold"
              >
                LOG IN
              </button>

              {/* Links */}
              <div className="text-center mt-6 text-sm text-gray-400">
                <p className="mb-4 cursor-pointer hover:text-white">
                  FORGOT PASSWORD?
                </p>
                <p>
                  No account?{" "}
                  <Link className="text-indigo-500 cursor-pointer hover:underline" to={'/register'}> Create One</Link>

                </p>
              </div>
            </Form>
          
        </Formik>
      </div>
    </div>
  );
}
export default Login