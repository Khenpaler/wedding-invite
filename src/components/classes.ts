/**
 * The one button pair and the one link look. Buttons step up on hover and press on
 * click; a link's underline draws across on hover.
 */
const button =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md px-5 py-2.5 text-sm transition-[translate,scale,background-color,color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]'

export const buttonFilled = `${button} bg-accent text-paper shadow-sm hover:shadow-md`

export const buttonOutline = `${button} border border-accent text-accent hover:bg-accent hover:text-paper`

export const textLink =
  'text-accent bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat pb-0.5 underline decoration-accent/30 underline-offset-4 transition-[background-size] duration-300 hover:bg-[length:100%_1px] hover:decoration-transparent'

/** A photograph inside a link: it zooms a little inside its own frame. */
export const photoZoom = 'transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]'
