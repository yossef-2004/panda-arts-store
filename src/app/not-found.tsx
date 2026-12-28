import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x py-28 text-center">
      <p className="text-6xl font-black text-amber">404</p>
      <h1 className="mt-4 text-2xl font-black">المنتج أو الصفحة غير موجودة · Page not found</h1>
      <Link href="/shop" className="btn btn-primary mt-8">
        المتجر · Shop
      </Link>
    </div>
  );
}
