function Header({currentuser}) {
  return (
    <div className="header-container">
      <h1 className="text-4xl font-bold">Hello {currentuser}!</h1>
      <p>I help you manage your activities ;)</p>
    </div>
  );
}   

export default Header;