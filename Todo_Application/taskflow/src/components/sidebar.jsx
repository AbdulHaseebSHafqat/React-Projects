import { LayoutDashboard, FileText, FolderOpen, MessageSquare, History, Settings } from "lucide-react";
import { useState } from "react";
import "../styles/sidebar.css";

function Sidebar() {
    const [activeItem, setActiveItem] = useState("Dashboard")
    const menuItems = [
        {
        name: "Dashboard", icon: LayoutDashboard },
        { name: "My Documents", icon: FileText },
        { name: "Collections", icon: FolderOpen },
        { name: "AI Chat", icon: MessageSquare },
        { name: "Chat History", icon: History },
        { name: "Settings", icon: Settings }];
    return (
        <nav className="sidebar">
            <h2>ResearchAI</h2>
            

            <ul>
                {menuItems.map((item)=>(
                    <li key={item.name}
                    className={activeItem == item.name ? "active" : ""}
                    onClick={()=> setActiveItem(item.name)}
                    >
                        <item.icon size={19}/>
                        <span>{item.name}</span>
                    </li>
                ))}
                {/* <li
                    className={activeItem === "Dashboard" ? "active" : ""}
                    onClick={() => setActiveItem("Dashboard")}
                >
                    <LayoutDashboard size={19} />
                    <span>Dashboard</span>
                </li>

                <li
                    className={activeItem === "My Documents" ? "active" : ""}
                    onClick={() => setActiveItem("My Documents")}
                >
                    <FileText size={19} />
                    <span>My Documents</span>
                </li>

                <li
                    className={activeItem === "Collections" ? "active" : ""}
                    onClick={() => setActiveItem("Collections")}
                >
                    <FolderOpen size={19} />
                    <span>Collections</span>
                </li>

                <li
                    className={activeItem === "AI Chat" ? "active" : ""}
                    onClick={() => setActiveItem("AI Chat")}
                >
                    <MessageSquare size={19} />
                    <span>AI Chat</span>
                </li>

                <li
                    className={activeItem === "Chat History" ? "active" : ""}
                    onClick={() => setActiveItem("Chat History")}
                >
                    <History size={19} />
                    <span>Chat History</span>
                </li>

                <li
                    className={activeItem === "Settings" ? "active" : ""}
                    onClick={() => setActiveItem("Settings")}
                >
                    <Settings size={19} />
                    <span>Settings</span>
                </li> */}
            </ul>
        </nav>
    );
}

export default Sidebar;
