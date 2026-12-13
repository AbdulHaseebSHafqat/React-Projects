import { BriefcaseBusiness } from "lucide-react";
import "../styles/auth.css";

function Authlogo(){
    return(
        <div className="auth-logo">
            <div className="auth-logo-icon">
            <BriefcaseBusiness size={24}/>
            </div>
            <h2>Job Pilot</h2>
        </div>
    )
}
export default Authlogo