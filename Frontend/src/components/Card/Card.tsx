import "./card.css"

interface cardProps{
    titulo: string
    data: string
    status: string
    onClick: () => void;
    onEdit: () => void;
}

export function Card({titulo, data, status, onClick, onEdit}: cardProps){
    return(
        <div className="card" onClick={onClick}>
            <button className="setting-btn" onClick={(e) => {
                e.stopPropagation()
                onEdit()
            }}>
                <img src="../assets/Menu Meatballs.svg"/>
            </button>
            <h2>{titulo}</h2>
            
            <div className="card-footer">
                <p className="card-date">{data}</p>
                <p>{status || "\u00A0"}</p>
            </div>
        </div>
    )
}