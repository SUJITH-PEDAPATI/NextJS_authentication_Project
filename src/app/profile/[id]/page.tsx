export default function UserProfile({ params }: any) {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen px-4 py-10">
            <div className="sakura-glass-card w-full max-w-lg rounded-3xl p-8 sm:p-10 flex flex-col items-center text-center">
                <span className="sakura-float mb-3 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-100/90 to-rose-200/80 border border-white/80 shadow-sm text-rose-600 text-3xl">
                    ❀
                </span>
                <h1 className="text-3xl font-semibold tracking-tight text-[#2d1f24] mb-4">
                    Profile
                </h1>
                <hr className="sakura-divider mb-6" />
                <p className="text-2xl sm:text-3xl font-medium text-[#4a333b] flex flex-wrap items-center justify-center gap-2">
                    Profile page
                    <span className="px-4 py-1.5 rounded-2xl bg-gradient-to-r from-amber-200/90 to-orange-200/90 border border-amber-300/80 text-[#5c2c16] text-lg sm:text-xl font-mono shadow-sm">
                        {params.id}
                    </span>
                </p>
            </div>
        </div>
    )
}
