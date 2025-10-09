import { MdDelete } from "react-icons/md";
import { FaCheck } from "react-icons/fa";
import { FaPenToSquare } from "react-icons/fa6";

const ToDoItem = ({ task, isComplete, id, completeTask, deleteTask }) => {
  return (
    <div className="items">
      <div className="item-list">
        <p className={isComplete ? "completed-task" : ""}>{task}</p>
        <div>
          <MdDelete
            className="icon delete-icon"
            onClick={() => deleteTask(id)}
          />
          <FaCheck
            className="icon check-icon"
            onClick={() => completeTask(id)}
          />
        </div>
      </div>
    </div>
  );
};

export default ToDoItem;
