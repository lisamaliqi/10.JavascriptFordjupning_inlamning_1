import { Card } from "react-bootstrap";
import { Link } from "react-router";
import { People } from "../../../types/People.types";


interface CharactersListProps {
    character: People;
};

const CharactersList: React.FC<CharactersListProps> = ({ character }) => {
    return (
        <Card className="mb-2" key={character.id}>
            <div className="card-body">
                <Link
                    to={`/characters/${character.id}`}
                    className="text-black text-decoration-none"
                >
                    {character.name}
                </Link>
            </div>
        </Card>
    )
};


export default CharactersList;