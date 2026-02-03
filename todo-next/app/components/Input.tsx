import { inputProps } from "../types";

const Input = ({name, type, placeholder, value}: inputProps) => {
    return (
        <div>
            <input 
                className="block w-full p-4 mx-2 border rounded-lg text-base bg-gray-700 border-gray-600 placeholder-gray-400 text-white"
                name={name}
                type={type}
                placeholder={placeholder}
                value={value}
                /> 
        </div>
    )
};

export default Input;