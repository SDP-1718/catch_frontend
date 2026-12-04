import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="mx-auto max-w-lg px-6 py-12">
      <h1 className="text-3xl font-semibold">CATch</h1>
      <Link className="mt-4 inline-block underline" href="/login">
        로그인
      </Link>
    </main>
  )
}
