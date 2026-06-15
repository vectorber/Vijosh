export default function Navbar() {
  return (
    <nav className="p-4 flex justify-between border-b">
      <h1 className="font-bold">Vijosh Tech Consults</h1>

      <div className="flex gap-4">
        <a href="/">Home</a>
        <a href="/products">Products</a>
        <a href="/services">Services</a>
        <a href="/contact">Contact</a>
      </div>
    </nav>
  );
}
