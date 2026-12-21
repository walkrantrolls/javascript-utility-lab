/**
 * @param {Array} iterable
 * @return {Promise<Array>}
 */
export default function promiseAll(iterable) {
  return new Promise((resolve, reject) => {
    iterable = Array.from(iterable);
    const results = [];
    let completed = 0;

    if(iterable.length=== 0) {
      return resolve([]);
    }

    iterable.forEach((promise, index) => {
      Promise.resolve(promise).then(value => {
        results[index] = value;
        completed++;

        if(completed===iterable.length){
          resolve(results);
        }
      }).catch(reject)
    })
  });
}

export { promiseAll };
