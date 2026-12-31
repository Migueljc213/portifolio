import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'José Miguel Cardozo — Desenvolvedor Back-end | Node.js, NestJS, TypeScript | Segurança de Aplicações | AWS',
  description:
    'Desenvolvedor Back-end | Node.js, NestJS, TypeScript | Segurança de Aplicações | AWS',
  keywords: [
    'Desenvolvedor Back-end',
    'Segurança de Aplicações',
    'AWS',
    'React',
    'Next.js',
    'Node.js',
    'NestJS',
    'TypeScript',
    'José Miguel Cardozo',
  ],
  authors: [{ name: 'José Miguel Cardozo' }],
  openGraph: {
    title: 'José Miguel Cardozo — Desenvolvedor Back-end | Node.js, NestJS, TypeScript | Segurança de Aplicações | AWS',
    description:
      'Desenvolvedor Back-end | Node.js, NestJS, TypeScript | Segurança de Aplicações | AWS',
    type: 'website',
    locale: 'pt_BR',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
