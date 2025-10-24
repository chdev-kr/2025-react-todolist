import "./List.css";
import TodoItem from "./TodoItem.jsx";

const List = ({ todos }) => {
  return (
    <div className="List">
      <h4>Todo List </h4>
      <input placeholder="검색어를 입력해주세요" />
      <div className="todos_wrapper">
        {todos.map((todo) => {
          return <TodoItem key={todo.id} {...todo} />;
        })}
      </div>
    </div>
  );
};

export default List;
