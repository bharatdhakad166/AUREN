
const Button = ({text, variant = "primary"}) => {
    const styles = {
        primary: "bg-[#172033] border border-[#172033] text-white hover:bg-white hover:text-[#172033] hover:border hover:border-gray-700",
        secondary: "bg-white text-[#172033] border border-gray-700 hover:bg-[#172033] hover:text-white",
    };
  return (
    <button
      className={`p-2 text-[.8rem] md:px-5 md:py-2 md:text-[16px] rounded-xl font-medium cursor-pointer transition ${styles[variant]}`}
    >
        {text}
    </button>
  )
}

export default Button