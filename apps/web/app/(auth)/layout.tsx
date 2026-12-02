import Image from "next/image"

export default function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="grid min-h-screen w-full grid-cols-1 lg:grid-cols-2">
      <div className="flex min-h-screen min-w-0 w-full flex-col px-6 py-8 sm:px-12 sm:py-12 lg:p-16">
        <div className="text-2xl font-medium">Mai.</div>
        <main className="flex flex-1 items-center justify-center py-10 sm:py-12">
          {children}
        </main>
      </div>
      <div className="hidden min-w-0 p-8 lg:block lg:p-16">
        <div className="relative h-[calc(100vh-4rem)] min-h-[32rem] w-full lg:h-[calc(100vh-8rem)]">
          <Image
            src="/nagano.jpg"
            alt="Nagano"
            fill
            priority
            className="rounded-md object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 rounded-b-md bg-gradient-to-t from-black/70 to-transparent px-6 pb-6 pt-20 text-white sm:px-8 sm:pb-8">
            <p className="text-4xl font-medium">Nagano</p>
            <span>Ka Long Li | Unsplash</span>
          </div>
        </div>
      </div>
    </div>
  )
}
