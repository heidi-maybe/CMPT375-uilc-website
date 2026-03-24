import Select from "@/components/shared/Select";

export default function SelectTestPage(){
    return(
        <>
        <Select 
        variant="primary"
        label="Primary Example"
        options={[{value:"sandy",label:"Sandy"},{value:"tooele",label:"Tooele"}]} 
        placeholder=""
        required={false}
        error=""
        className="my-4"/>

        <Select
        variant="secondary"
        label="Secondary Example"
        options={[{value:"sandy",label:"Sandy"},{value:"tooele",label:"Tooele"}]} 
        placeholder=""
        required={false}
        error=""
        className="my-4"/>

        <Select
        variant="primary"
        label="Required Example"
        options={[{value:"sandy",label:"Sandy"},{value:"tooele",label:"Tooele"}]} 
        placeholder=""
        required={true}
        error=""
        className="my-4"/>

        <Select
        variant="primary"
        label="Placeholder Example"
        options={[{value:"sandy",label:"Sandy"},{value:"tooele",label:"Tooele"}]} 
        placeholder="Select an option"
        required={false}
        error=""
        className="my-4"/>

        <Select
        variant="primary"
        label="Error Example"
        options={[{value:"sandy",label:"Sandy"},{value:"tooele",label:"Tooele"}]} 
        placeholder=""
        required={false}
        error="This is an error message"
        className="my-4"/>

        <Select
        variant="primary"
        label="Disabled Example"
        options={[{value:"sandy",label:"Sandy"},{value:"tooele",label:"Tooele"}]} 
        placeholder=""
        required={false}
        error=""
        className="my-4"
        disabled={true}/>

        </>
    )
}