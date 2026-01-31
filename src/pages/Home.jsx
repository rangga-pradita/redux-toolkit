import { useSelector, useDispatch } from "react-redux";
import { setSelectedUser } from "../features/todoSlice";
import { upVote, downVote } from "../features/voteSlice";
import { Link } from "react-router-dom";

export default function Home(){
    const dispatch = useDispatch();
    const { list, selectedUser } = useSelector(state => state.todo);
    const votes = useSelector(state => state.vote);

    const filteredTodos =
    selectedUser === "All"
    ? list
    : list.filter(todo => todo.user === selectedUser);

    return(
        <div>
            <h2>Todo List</h2>

            <select value={selectedUser} onChange={e => dispatch(setSelectedUser(e.target.value))}>
                <option value="All">All</option>
                <option value="Ardha">Ardha</option>
                <option value="Riffi">Riffi</option>
                <option value="Ana">Ana</option>
            </select>

            <ul>
                {filteredTodos.map(todo =>(
                    <li key={todo.id}>
                        <Link to={`/detail/${todo.id}`}>{todo.title}</Link>
                        <br/>
                        Vote: {votes[todo.id] || 0}
                        <button onClick={() => dispatch(upVote(todo.id))}>+</button>
                        <button onClick={() => dispatch(downVote(todo.id))}>-</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}