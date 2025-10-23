import "./Header.css";
const Header = () => {
  return (
    <div className="Header">
      <h3 className="sr-only">오늘 날짜</h3>
      <h4 className="date">{new Date().toDateString()}</h4>
    </div>
  );
};

export default Header;
