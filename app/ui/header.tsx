import Link from 'next/link';

export default function Header() {
  return (
  <>

  <header>
    <section className="w-full flex justify-between p-1 bg-gradient-to-r
      from-blue-500 via-purple-500 to-rose-500 text-white text-sm md:text-base"
    >
      <Link href="/">
        TN Authenticator
      </Link>
      <p>tu-nguyen@tnadvancement.com</p>
    </section>
  </header>

  </>
  );
}
