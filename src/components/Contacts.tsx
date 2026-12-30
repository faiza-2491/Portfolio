import type { Contact } from "../types"

function Contacts({linkedIn, email}: Contact){
    return (
        <>
            <div className = "contact" id = "contact">
                <h2>Contact Me</h2>
                <div className = "linkedIn">
                    <h3>LinkedIn: </h3> <a href = {linkedIn} target = "_blank">{linkedIn}</a>
                </div>
                <div>
                    <h3>Email: </h3> <p>{email}</p>
                </div>
            </div>
        </>
    )
}

export default Contacts