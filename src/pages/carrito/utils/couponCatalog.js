const sources = import.meta.glob("/src/data/cupones.json", { eager: true, import: "default" })
const source = sources["/src/data/cupones.json"]

export const couponCatalog = Array.isArray(source) ? source : []
