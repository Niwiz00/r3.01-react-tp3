import Salut from './components/Salut.jsx';
import Carte from './components/Carte.jsx';
import FicheMembre from './components/FicheMembre.jsx';
import { members } from './data/members.js';
export default function App() {
    return (
        <div>
            <Carte><Salut prenom ="Alicia" nom ="Martine" ville="Paris"/></Carte>
            <Carte className={"carte-sombre"}><Salut prenom ="Alice" nom ="Martin" ville="Paris"/></Carte>
            <Carte className={"carte-glass"}><Salut prenom ="Alice" nom ="Martin" /></Carte>

            <Carte className="carte-sombre">
                <h3>Carte-sombre</h3>
                Texte
                <p>paragraphe</p>
            <Salut prenom ="Bob" nom ="Leroy" ville="Tour"/>
            </Carte>
            <Carte>teste</Carte>
            <FicheMembre membre={members[0]} />
        </div>
    )
}