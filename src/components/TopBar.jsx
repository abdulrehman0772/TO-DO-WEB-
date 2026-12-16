export default function TopBar() {
  return (
    <div className="topbar">
      <p className="topbar__text">
        Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{" "}
        <a className="topbar__link" href="#shop">ShopNow</a>
      </p>

      <button type="button" className="topbar__lang" aria-label="Change language">
        English
        <img src="/DropDown.png" alt="" width="24" height="24" />
      </button>
    </div>
  );
}