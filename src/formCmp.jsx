import React from "react";


const FormCmp = () => {


    const [formData, setFormData] = React.useState({
        name: "",
        email: ""
    })


    const onchangeVal = (name, value) => {
        setFormData({ ...formData, [name]: value });
    }

    const onErrorValid = () => {

        if (formData.name.length === 0) {
            alert("Enter Name")
            return
        }
        if (formData.email.length === 0) {
            alert("Enter Mail")
            return
        }

        if (!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))) {
            alert("Invalid Email");
            return
        }

        alert("Form Submitted!")
    }

    const submit = () => {
        onErrorValid();
    }


    return (
        <>
            <div style={{ padding: "20px" }}>
                <h1>FORM CMP</h1>
                <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "20px" }}>
                    <input placeholder="name" name="name" value={formData?.name} onChange={(e) => onchangeVal("name", e.target.value)} />
                    {formData.name.length === 0 ? <p style={{ color: "red" }}>enter name</p> : <></>}
                    <input placeholder="email" name="email" value={formData?.email} onChange={(e) => onchangeVal("email", e.target.value)} />
                    {formData.email.length === 0 ? <p style={{ color: "red" }}>enter mail</p> : <></>}
                    <button type="submit" onClick={() => submit()}>Submit</button>
                </div>
            </div>
        </>
    )
}

export default FormCmp;