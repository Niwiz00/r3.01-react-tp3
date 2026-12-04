export default function Salut({prenom,nom,ville }){
    if (ville === undefined){
        return (
            <p>
                Bonjour {prenom} {nom} ! Bienvenue sur ReactCamp.
            </p>
        )
    }
    return (
        <p>
            Bonjour {prenom} {nom} de {ville}! Bienvenue sur ReactCamp.
        </p>
    )

}