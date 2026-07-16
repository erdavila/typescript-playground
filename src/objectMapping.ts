type InEntries<Obj> = {
  [K in keyof Obj]: [key: K, value: Obj[K]];
}[keyof Obj];

type OutObj<OutEntry extends [string, any]> = {
  [K in OutEntry[0]]: Extract<OutEntry, [K, any]>[1];
};

export function mapEntries<InObj extends Record<string, any>, OutEntry extends [string, any]>(
  object: InObj,
  callback: (...args: InEntries<InObj>) => OutEntry,
): OutObj<OutEntry> {
  const inEntries = Object.entries(object);
  const outEntries = inEntries.map((inEntry) => {
    const [key, value] = inEntry;
    const outEntry = callback(key, value);
    return outEntry;
  });
  const outObject = Object.fromEntries(outEntries);
  return outObject as any;
}
