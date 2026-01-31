import {useParams, Link} from "react-router-dom";
import { useSelector } from "react-redux";

export default function Detail(){
    const {id} = useParams();
    const todos = useSelector(state => state.todo.list);
    const votes = useSelector(state => state.vote);

    const todo = todos.find(t => t.id === Number(id));

    if (!todo) return <p>Todo tidak ditemukan</p>;

    return(
        <div>
            <h2>Detail Todo</h2>
            <p>Judul: {todo.title}</p>
            <p>User: {todo.user}</p>
            <p>Vote: {votes[todo.id] || 0}</p>

            <Link to="/">Kembali</Link>
        </div>
    );
}