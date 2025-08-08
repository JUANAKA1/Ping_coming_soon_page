import { useForm } from "react-hook-form";
import toast, { Toaster } from "react-hot-toast";
const notify = (email) => toast.success(`Correo enviado exitosamente a ${email}!`);

const Form = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    notify(data.email);
  };

  return (
    <form
      className="max-w-[280px] m-auto mb-10 sm:flex sm:items-start sm:max-w-[637px] sm:gap-4"
      onSubmit={handleSubmit(onSubmit)}
    >
      <Toaster />
      <div className="w-full">

      <input
        type="email"
        placeholder="Your email address..."
        className={`text-[10px] border border-Blue-500/20 p-2 rounded-full w-full placeholder:text-[10px] placeholder:text-Blue-500/20 focus:outline-none ${
          errors.email && "border-Red-400"
        } `}
        {...register("email", {
          required: true,
          pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        })}
      />
      {errors.email?.type === "pattern" && (
        <p className="text-Red-400 italic text-[.625rem] mt-1 sm:text-left sm:ml-4">
          Please provide a valid email address
        </p>
      )}
      {errors.email?.type === "required" && (
        <p className="text-Red-400 italic text-[.625rem] mt-1 sm:text-left sm:ml-4">
          The field is required
        </p>
      )}
      </div>

      <button className="bg-Blue-500 rounded-full w-full p-1 text-white font-semibold mt-4 shadow-lg shadow-Blue-500/40 cursor-pointer sm:w-[240px] sm:mt-0 ">
        Notify Me
      </button>
    </form>
  );
};
export default Form;
