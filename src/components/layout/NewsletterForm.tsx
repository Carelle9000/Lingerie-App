'use client'

export default function NewsletterForm() {
  return (
    <form
      className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
      onSubmit={(e) => {
        e.preventDefault()
        const input = e.currentTarget.querySelector('input[type="email"]') as HTMLInputElement
        alert(`Merci ! Vous êtes abonné(e) avec ${input.value}`)
        input.value = ''
      }}
    >
      <input
        type="email"
        placeholder="Votre adresse email"
        className="flex-1 px-4 py-3 bg-white/10 border border-white/20 text-white placeholder:text-white/50 font-lato text-sm focus:outline-none focus:border-rose-poudre transition-colors"
        required
      />
      <button
        type="submit"
        className="px-6 py-3 bg-white text-bordeaux font-raleway text-xs font-semibold uppercase tracking-widest hover:bg-rose-pale transition-colors whitespace-nowrap"
      >
        S&apos;abonner
      </button>
    </form>
  )
}
