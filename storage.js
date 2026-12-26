'use strict';

function createLocalDatabase(host = window) {
  const storageKey = 'nawyki:dane';
  const subscriptions = new Set();
  const metadata = Object.freeze({fromCache: false, hasPendingWrites: false});
  const copy = value => JSON.parse(JSON.stringify(value));

  function read() {
    const raw = host.localStorage.getItem(storageKey);
    return raw === null ? {documents: {}, lastBackup: null} : JSON.parse(raw);
  }

  function documentSnapshot(path, value) {
    return {
      id: path.split('/').at(-1),
      exists: value !== undefined,
      data: () => value === undefined ? undefined : copy(value),
      metadata
    };
  }

  function subscribe(select, next, error) {
    function notify(documents) {
      next(select(documents));
    }
    const subscription = {notify, error};
    subscriptions.add(subscription);
    try {
      notify(read().documents);
    } catch (cause) {
      error(cause);
    }
    return () => subscriptions.delete(subscription);
  }

  function publish() {
    let documents;
    try {
      ({documents} = read());
    } catch (cause) {
      for (const {error} of subscriptions) error(cause);
      return;
    }
    for (const {notify, error} of subscriptions) {
      try {
        notify(documents);
      } catch (cause) {
        error(cause);
      }
    }
  }

  function write(state, notify = true) {
    host.localStorage.setItem(storageKey, JSON.stringify(state));
    if (notify) publish();
  }

  host.addEventListener('storage', event => {
    if (event.key === storageKey || event.key === null) publish();
  });

  return {
    doc(path) {
      return {
        set(data) {
          const state = read();
          state.documents[path] = data;
          write(state);
        },
        onSnapshot(next, error) {
          return subscribe(documents => documentSnapshot(path, documents[path]), next, error);
        }
      };
    },
    collection(path) {
      return {
        onSnapshot(next, error) {
          let previous = new Map();
          const prefix = path + '/';
          return subscribe(documents => {
            const rows = new Map(Object.entries(documents).filter(([id]) =>
              id.startsWith(prefix) && !id.slice(prefix.length).includes('/')));
            const docs = [...rows].map(([id, value]) => documentSnapshot(id, value));
            const changes = [];
            for (const [id, value] of rows) {
              const type = !previous.has(id) ? 'added' :
                JSON.stringify(previous.get(id)) !== JSON.stringify(value) ? 'modified' : null;
              if (type) changes.push({type, doc: documentSnapshot(id, value)});
            }
            for (const [id, value] of previous) {
              if (!rows.has(id)) changes.push({type: 'removed', doc: documentSnapshot(id, value)});
            }
            previous = rows;
            return {docs, size: docs.length, empty: !docs.length, metadata, docChanges: () => changes.slice()};
          }, next, error);
        }
      };
    },
    readBackup() {
      return read();
    },
    markBackup(date) {
      write({...read(), lastBackup: date}, false);
    },
    restore(documents) {
      write({...read(), documents});
    }
  };
}
