import Carte from './Carte.jsx';
import Salut from './Salut.jsx';
import Avatar from './Avatar.jsx';

export default function ListeMembres({ members }) {
    return (
        <div className="liste-membres">
            {members.map((membre) => (
                <Carte key={membre.id}>
                    <div className="membre-header">
                        <Avatar {...membre} />
                        <div className="membre-info">
                            <Salut {...membre} />
                        </div>
                    </div>
                </Carte>
            ))}
        </div>
    );
}
