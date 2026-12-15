// Un link "pendiente" es un placeholder (LINK_...) que todavía no se completó.
export const isPending = (href) => !href || href.startsWith('LINK_')

// Los links que salen del sitio se abren en otra pestaña.
export const isExternal = (href) => /^https?:\/\//.test(href)
