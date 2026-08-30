import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import InputField from "@/components/forms/InputField";
import SelectField from "@/components/forms/SelectField";
import FooterLink from "@/components/forms/FooterLink";
import { useNavigate } from "react-router-dom";
import axiosInstance from "@/api/axiosInstance";
import { useAuthStore } from "@/store/authStore";

const SignUp = ({ onSwitch }) => {
  const setUser = useAuthStore((state) => state.setUser);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onBlur",
  });

  const onSubmit = async (data) => {
    console.log(data);

    try {
      const response = await axiosInstance.post("/auth/sign-up", data);
      const { token, user } = response.data.data;
      localStorage.setItem("token", token);
      setUser(user);
      navigate("/");
    } catch (error) {
      console.error("Full signup error:", error.response || error);

      const message =
        error.response?.data?.message ||
        "Something went wrong during signup. Please try again.";
      console.error("Signup error:", message);
    }
  };

  const password = watch("password");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full">
      <InputField
        name="username"
        label="Username"
        placeholder="Username"
        register={register}
        error={errors.username}
        validation={{ required: "Full name is required", minLength: 2 }}
      />

      <InputField
        name="email"
        label="Email"
        placeholder="example@example.com"
        register={register}
        error={errors.email}
        validation={{
          required: "Email is required",
          pattern: {
            value: /^\S+@\S+\.\S+$/,
            message: "Enter a valid email",
          },
        }}
      />

      <InputField
        name="password"
        label="Password"
        placeholder="Password"
        type="password"
        register={register}
        error={errors.password}
        validation={{
          required: "Password is required",
          minLength: {
            value: 6,
            message: "Password must be at least 6 characters long",
          },
          pattern: {
            value: /^(?=.*[A-Z])(?=.*\d)(?=.*[@#])[A-Za-z\d@#]{6,}$/,
            message:
              "Password must contain at least one uppercase letter, one number, and one special character (@ or #)",
          },
        }}
      />

      <InputField
        name="confirmPassword"
        label="Confirm Password"
        placeholder="Re-enter your password"
        type="password"
        register={register}
        error={errors.confirmPassword}
        validation={{
          required: "Please confirm your password",
          validate: (value) => value === password || "Passwords do not match",
        }}
      />



      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full mt-5 submit-button"
      >
        {isSubmitting ? "Creating Account..." : "Start Your Investing Journey"}
      </Button>

      <FooterLink
        text="Already have an Account?"
        linkText="Sign In"
        onSwitch={onSwitch}
      />
    </form>
  );
};

export default SignUp;
