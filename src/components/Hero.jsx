import logo from "../assets/images/logo.svg";
const Hero = () => {
  return (
    <header className="flex flex-col items-center justify-center gap-6 mt-20 mb-8 ">
      <img src={logo} alt="logo" className="mb-6 w-14 sm:w-[90px]"/>
      <h1 className="text-[1.375rem] sm:text-5xl">We are launching <span className="font-bold text-Blue-950">soon!</span> </h1>
      <p className="text-Blue-950 text-xs font-light sm:text-xl">Subscribe and get notified</p>
    </header>
  );
};
export default Hero;
