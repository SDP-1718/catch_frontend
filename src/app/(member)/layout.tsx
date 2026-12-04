import Link from 'next/link'
import type { ReactNode } from 'react'

export default function MemberLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-lg px-6 py-8">
      <nav aria-label="주 메뉴" className="mb-8 flex flex-wrap gap-4">
        <Link href="/wishlist">위시리스트</Link>
        <Link href="/tournaments">토너먼트</Link>
        <Link href="/reports">리포트</Link>
        <Link href="/my">마이</Link>
      </nav>
      {children}
    </div>
  )
}
