import "./Editor.css";

const Editor = () => {
  return (
    <>
      <h3 class="sr-only">투두 리스트 입력</h3>
      <h4>오늘 할 일</h4>
      <div className="Editor">
        <input placeholder="새로운 Todo..." />
        <button>추가</button>
      </div>
    </>
  );
};

export default Editor;
