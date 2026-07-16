const Header = () => (
  <header className="sticky top-0 z-50 border-b border-border bg-page/95 backdrop-blur">
    <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between px-5 sm:px-12">
      <a href="#" className="flex items-center gap-2.5">
        <div className="grid h-[30px] w-[30px] place-items-center rounded-[9px] bg-primary text-[15px] font-extrabold text-primary-foreground">
          F
        </div>
        <span className="text-base font-bold">Frilanskalkylatorn</span>
      </a>
      <nav className="flex items-center gap-7 text-sm font-medium text-secondary-foreground">
        <a
          href="#how-it-works"
          className="hidden transition-colors hover:text-primary sm:block"
        >
          Så funkar det
        </a>
        <a
          href="#calculator"
          className="hidden transition-colors hover:text-primary sm:block"
        >
          Räkna
        </a>
        <a
          href="#calculator"
          className="rounded-pill bg-primary px-[18px] py-[9px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
        >
          Börja räkna
        </a>
      </nav>
    </div>
  </header>
);

export default Header;
