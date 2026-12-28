import { NavLink } from "react-router-dom"
import internYo from '../../../../../util/assets/Intern yo.svg'
import background1 from '../../../../../util/assets/logobackground1.svg'
import background2 from '../../../../../util/assets/logobackground2.svg'
import categoryIcon from '../../../../assets/Category.svg'
import profileIcon from '../../../../../util/assets/Star.svg'
import curriculumIcon from '../../../../../util/assets/doc.svg'
import presentationsIcon from '../../../../../util/assets/letter.svg'
import settingsIcon from '../../../../../util/assets/Setting.svg'
import calendarIcon from '../../../../../util/assets/Calender.svg'
import notificationIcon from '../../../../../util/assets/Notification.svg'
import "./sidebar.css"

const disabledLinkClass = "sidebar-link sidebar-link--disabled"

export function Sidebar (){
    return(
        <aside className="sidebar" aria-label="Navegação principal">
            <header className="sidebar-header">
                <img src={internYo} alt="" />
                <img src={background1} alt="" aria-hidden="true" />
                <img src={background2} alt="" aria-hidden="true" />
            </header>

            <nav className="sidebar-content" aria-label="Seções">
                <NavLink
                    to="candidaturas"
                    end
                    className={({ isActive }) => isActive ? "sidebar-link is-active" : "sidebar-link"}
                >
                    <img className="sidebar-icon" src={categoryIcon} alt="" aria-hidden="true" />
                    <span>Candidaturas</span>
                </NavLink>
                <span className={disabledLinkClass} aria-disabled="true">
                    <img className="sidebar-icon" src={profileIcon} alt="" aria-hidden="true" />
                    <span>Banco de talentos</span>
                </span>
                <span className={disabledLinkClass} aria-disabled="true">
                    <img className="sidebar-icon" src={curriculumIcon} alt="" aria-hidden="true" />
                    <span>Currículos</span>
                </span>
                <span className={disabledLinkClass} aria-disabled="true">
                    <img className="sidebar-icon" src={presentationsIcon} alt="" aria-hidden="true" />
                    <span>Apresentações</span>
                </span>
                <span className={disabledLinkClass} aria-disabled="true">
                    <img className="sidebar-icon" src={calendarIcon} alt="" aria-hidden="true" />
                    <span>Entrevistas</span>
                </span>
            </nav>

            <footer className="sidebar-footer">
                <span className={disabledLinkClass} aria-disabled="true">
                    <img className="sidebar-icon" src={notificationIcon} alt="" aria-hidden="true" />
                    <span>Notificações</span>
                </span>
                <span className={disabledLinkClass} aria-disabled="true">
                    <img className="sidebar-icon" src={settingsIcon} alt="" aria-hidden="true" />
                    <span>Configurações</span>
                </span>
            </footer>
        </aside>
    )
}