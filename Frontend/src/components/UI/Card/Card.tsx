import "./card.css"
import menuIcon from "../../../../assets/Menu Meatballs.svg"

interface cardProps{
    titulo: string
    data: string
    status: string
    statusKey?: string
    onClick: () => void;
    onEdit: () => void;
}

export function Card({titulo, data, status, statusKey, onClick, onEdit}: cardProps){
    return(
        <article className={`card card--${statusKey ?? "default"}`}>
            <button
                className="card-main"
                type="button"
                aria-label={`Ver detalhes de ${titulo}`}
                onClick={onClick}
            >
                <span className="card-title">{titulo}</span>
                <span className="card-date">{data}</span>
                <span className={`card-status card-status--${statusKey ?? "default"}`}>{status || "\u00A0"}</span>
            </button>
            <button
                className="setting-btn"
                type="button"
                aria-label={`Editar ${titulo}`}
                onClick={onEdit}
            >
                <img src={menuIcon} alt="" />
            </button>
        </article>
    )
}