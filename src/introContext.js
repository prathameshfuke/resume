import { createContext } from 'react'

// True once the intro warp has started fading out (or never played). The landing holds its title until then.
export const IntroContext = createContext(true)
