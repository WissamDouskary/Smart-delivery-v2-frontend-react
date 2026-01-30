import { MoonLoader } from "react-spinners";

export default function CustomSpinner() {
    return (<div className="flex fixed justify-center items-center z-50 inset-0 bg-black/30">
        <MoonLoader
            color="#ffffff"
            size={40}
        />
    </div>)
}