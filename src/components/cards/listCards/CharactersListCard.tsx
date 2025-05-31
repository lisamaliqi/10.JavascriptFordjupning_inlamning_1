import { Card } from "react-bootstrap";
import { Link } from "react-router";
import { People } from "../../../types/People.types";


interface CharactersListProps {
    character: People;
};

const CharactersList: React.FC<CharactersListProps> = ({ character }) => {
    return (
        <Card className="text-light mb-2" key={character.id}>
            <div className="card-body p-3">
                <Link
                    to={`/people/${character.id}`}
                    className="card-link"
                >
                    {character.name}
                </Link>
            </div>
        </Card>
    )
};


export default CharactersList;