import { useState } from "react";
import { Formik, Form } from "formik";
import { useNavigate } from "react-router-dom";
import { store } from "../store";
import FormInput from "../components/FormInput";
import {
  loginFields,
  loginInitialValues,
  loginSchema,
  registerFields,
  registerInitialValues,
  registerSchema,
} from "../data/authFormData";
import api from "../services/axios";
import { loginUser } from "../store/auth/loginSlice";


const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const dispatch = store.dispatch;
  const navigate = useNavigate();

  const fields = isLogin ? loginFields : registerFields;
  const initialValues = isLogin ? loginInitialValues : registerInitialValues;
  const validationSchema = isLogin ? loginSchema : registerSchema;

  const handleSubmit = async (values: any) => {
    try {
      if (isLogin) {
        await dispatch(loginUser(values)).unwrap();
        navigate("/");
      } else {
        await api.post("/auth/register", values);
        setIsLogin(true);
      }
    } catch {
      alert("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      {/* LEFT SIDE – IMAGE / BRANDING */}
      <div className="hidden md:flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700 text-white p-10">
        <div className="max-w-md text-center">
          <h1 className="text-4xl font-bold mb-4"> Todo App</h1>
          <p className="text-lg opacity-90">Organize your work, manage tasks, and stay productive.</p>
        </div>
      </div>

      {/* RIGHT SIDE – FORM */}
      <div className="flex items-center justify-center bg-gray-100 p-6">
        <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-center mb-2">
            {isLogin ? "Welcome Back " : "Create Account "}
          </h2>

          <p className="text-sm text-gray-500 text-center mb-6">
            {isLogin ? "Login to continue managing your tasks" : "Register to start managing your tasks"}
          </p>

          <Formik
            initialValues={initialValues}
            enableReinitialize
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            <Form className="space-y-4">
              {fields.map((field: any) => (
                <FormInput key={field.name} {...field} />
              ))}

              <button
                type="submit"
                className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition active:scale-95"
              >
                {isLogin ? "Login" : "Register"}
              </button>
            </Form>
          </Formik>

          <p className="text-sm text-center text-gray-600 mt-6">
            {isLogin ? "Don’t have an account?" : "Already have an account?"}{" "}
            <button onClick={() => setIsLogin(!isLogin)} className="text-indigo-600 hover:underline font-medium">
              {isLogin ? "Register" : "Login"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
