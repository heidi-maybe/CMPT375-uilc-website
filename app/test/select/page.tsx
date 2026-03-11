import Select from "@/components/shared/Select";

export default function SelectTestPage() {
    return(
        <Select 
        variant="secondary" 
        label = "City"
        options={[{ value: "sandy", label: "Sandy" }, { value: "tooele", label: "Tooele" }]} 
        placeholder="" 
        required = {true}
        error="Example error message" 
        className="my-4" />
    )
}