import { nanoid } from 'nanoid';

// composables/useIndexedDB.ts
export type Item = Record<string, any> & {
  id?: string;
  createdAt?: number;
  updatedAt?: number;
};

let dbInstance: IDBDatabase | null = null;

const openDB = (dbName: string, storeNames: string[]): Promise<IDBDatabase> => {
  if (dbInstance) return Promise.resolve(dbInstance);

  return new Promise((resolve, reject) => {
    const request = indexedDB.open(dbName, 2);

    request.onupgradeneeded = event => {
      const db = (event.target as IDBRequest).result;
      for (const storeName of storeNames) {
        if (!db.objectStoreNames.contains(storeName)) {
          db.createObjectStore(storeName, { keyPath: 'id' });
        }
      }
    };

    request.onerror = () => reject(new Error('Failed to open IndexedDB'));

    request.onsuccess = event => {
      dbInstance = (event.target as IDBRequest).result as IDBDatabase;
      resolve(dbInstance);
    };
  });
};

export default () => {
  const config = useRuntimeConfig();
  const dbName = (config.public.dbName as string) ?? [];
  const storeNames = (config.public.dbStoreNames as string[]) ?? [];

  const dayjs = useDayjs();

  const _actionBuilder = <T>(
    storeName: string,
    mode: IDBTransactionMode,
    action: (objectStore: IDBObjectStore) => IDBRequest<any>
  ) =>
    new Promise<T>(async (resolve, reject) => {
      const db = await openDB(dbName, storeNames);
      const transaction = db.transaction(storeName, mode);
      const store = transaction.objectStore(storeName);
      const request = action(store);

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(new Error('Failed'));
    });

  const upsert = async (storeName: string, item: Item) => {
    let old: Item | null = null;

    if (item.id) old = await findOne(storeName, item.id);
    else item.id = nanoid();

    if (
      !_isEqual(
        _omit(old ?? {}, ['createdAt', 'updatedAt']),
        _omit(item, ['createdAt', 'updatedAt'])
      )
    ) {
      await _actionBuilder(storeName, 'readwrite', objectStore =>
        objectStore.put({
          ...item,
          createdAt: old?.createdAt ?? dayjs().valueOf(),
          updatedAt: dayjs().valueOf(),
        })
      );
    }
    return item;
  };

  const findOne = <T extends Item>(storeName: string, id: string) =>
    _actionBuilder<T>(storeName, 'readonly', objectStore =>
      objectStore.get(id)
    );

  const findOneLatest = async <T extends Item>(storeName: string) => {
    const result = await findAll<T>(storeName);
    return _maxBy(result, x => x.updatedAt);
  };

  const findAll = <T extends Item>(storeName: string) =>
    _actionBuilder<T[]>(storeName, 'readonly', objectStore =>
      objectStore.getAll()
    );

  const findAllKeys = async (storeName: string) => {
    const result = await _actionBuilder<string[]>(
      storeName,
      'readonly',
      objectStore => objectStore.getAll()
    );

    return _orderBy(result, x => x.createdAt, 'desc')?.map(x => x.id);
  };

  const remove = async (storeName: string, id: string) =>
    _actionBuilder(storeName, 'readwrite', objectStore =>
      objectStore.delete(id)
    );

  return Object.fromEntries(
    storeNames.map(x => [
      x,
      {
        upsert: <T extends Item>(item: T) => upsert(x, item),
        findOne: (id: string) => findOne(x, id),
        findOneLatest: () => findOneLatest(x),
        findAll: () => findAll(x),
        findAllKeys: () => findAllKeys(x),
        remove: (id: string) => remove(x, id),
      },
    ])
  );
};
