// Build a visual trace for JSON values without changing the source.
export function buildCloneSteps(value) {
  const steps = [];
  let partial;
  let visited = 0;

  function record(path, title, description) {
    steps.push({
      path,
      title,
      description,
      output: JSON.stringify(partial, null, 2),
    });
  }

  function visit(item, path, attach, depth) {
    if (++visited > 100 || depth > 20) {
      throw new Error('Use a smaller or less deeply nested value for the walkthrough.');
    }

    if (item === null || typeof item !== 'object') {
      attach(item);
      record(path, 'Return primitive', 'Primitive values are returned as-is.');
      return;
    }

    const isArray = Array.isArray(item);
    const copy = isArray ? [] : {};
    attach(copy);
    record(
      path,
      isArray ? 'Create array' : 'Create object',
      'Create a new container, then recursively visit its contents.',
    );

    if (isArray) {
      item.forEach((child, index) => {
        visit(child, path + '[' + index + ']', (result) => copy.push(result), depth + 1);
      });
    } else {
      for (const key of Object.keys(item)) {
        if (key === '__proto__') {
          throw new Error('The walkthrough does not support __proto__ keys.');
        }
        visit(item[key], path + '[' + JSON.stringify(key) + ']', (result) => {
          copy[key] = result;
        }, depth + 1);
      }
    }

    record(path, isArray ? 'Return array' : 'Return object', 'All children are copied. Return this container to the caller.');
  }

  visit(value, '$', (result) => { partial = result; }, 0);
  return steps;
}
