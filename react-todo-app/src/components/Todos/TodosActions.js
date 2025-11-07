import { RiDeleteBin2Line, RiRefreshFill } from "react-icons/ri";
import Button from '../UI/Button';
import styles from './TodosActions.module.css';

function TodosActions({ resetTodos, deletCompletedTodos, completedTodosExist }) {
    return (
        <div className={styles.todosActionContainer}>
            <Button title="Reset Todos" onClick={resetTodos}>
                <RiRefreshFill />
            </Button>
            <Button title="Clear Completed Todos" onClick={deletCompletedTodos} disabled={!completedTodosExist}>
                <RiDeleteBin2Line />
            </Button>
        </div>
    );
}

export default TodosActions;