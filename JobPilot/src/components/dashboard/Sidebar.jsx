import {
  LayoutDashboard,
  Search,
  BriefcaseBusiness,
  Bookmark,
  FileUser,
  Bot,
  ChartNoAxesColumnIncreasing,
  Settings,
  LogOut,
  Icon,
} from "lucide-react";

const menuItems =[
    { name: "Dashboard", icon: LayoutDashboard },
  { name: "Find Jobs", icon: Search },
  { name: "My Applications", icon: BriefcaseBusiness },
  { name: "Saved Jobs", icon: Bookmark },
  { name: "Resume & Profile", icon: FileUser },
  { name: "AI Assistant", icon: Bot },
  { name: "Analytics", icon: ChartNoAxesColumnIncreasing },
  { name: "Settings", icon: Settings },
]

function Sidebar(){
    return(
        <aside className="sidebar">
        <div className="sidebar-logo">
        <BriefcaseBusiness size={26}/>
        <p>JobPilot</p>
    </div>
          <nav className="sidebar-nav">
        {menuItems.map((item)=>{
            const Icon = item.icon;
            return(
                <div className="sidebar-item" key={item.name}>
                    <Icon size={20}/>
                    <span>{item.name}</span>
                </div>
            )
        })}
      </nav>

      <div className="sidebar-footer">
        {/* Logout button will come here */}
      </div>

        </aside>
    )
}
export default Sidebar