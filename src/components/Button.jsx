
const Button = ({text, variant = "primary"}) => {
    const styles = {
        primary: "bg-[#172033] border border-[#172033] text-white hover:bg-white hover:text-[#172033] hover:border hover:border-gray-700",
        secondary: "bg-white text-[#172033] border border-gray-700 hover:bg-[#172033] hover:text-white",
    };
  return (
    <button
      className={`px-5 py-2.5 rounded-xl font-medium cursor-pointer transition ${styles[variant]}`}
    >
        {text}
    </button>
  )
}

export default Button