/**
 * @param {Array<{user: number, duration: number, equipment: Array<string>}>} sessions
 * @returns {Array<{user: number, duration: number, equipment: Array<string>}>}
 */
export default function mergeData(sessions) {
  const mergedData = new Map();
  for (let session of sessions) {
    const { user, duration, equipment } = session;

    if (!mergedData.has(user)) {
      mergedData.set(user, { user, duration: 0, equipment: new Set() });
    }

    const prevSession = mergedData.get(user);
    prevSession.duration += duration;

    for (let item of equipment) {
      prevSession.equipment.add(item);
    }
  }

  return Array.from(mergedData.values(), (userData) => ({
    user: userData.user,
    duration: userData.duration,
    equipment: [...userData.equipment].sort(),
  }));
}
