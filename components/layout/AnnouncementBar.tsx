export function AnnouncementBar() {
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] bg-[var(--color-stone-black)] px-4 py-2.5 text-center">
      <p className="font-sans text-xs tracking-widest text-[var(--color-carrara-white)] uppercase">
        Free shipping on orders over $60 &middot; Plastic-free packaging
      </p>
    </div>
  )
}
