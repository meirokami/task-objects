function personUpdate(person) {
    if (person.gender === 'female') {
        delete person.age;
    } else if (person.gender === 'male') {
        if (!('income' in person)) {
            person.income = 100000;
        }
    }
    return person;
}

function objectFieldsList(obj1, obj2, obj3) {
    const allKeys = [
        ...Object.keys(obj1),
        ...Object.keys(obj2),
        ...Object.keys(obj3),
    ];
    return [...new Set(allKeys)].sort();
}

function objectClone(obj, count) {
    const result = [];
    for (let i = 0; i < count; i++) {
        const clone = structuredClone(obj);
        clone.id = i;
        result.push(clone);
    }
    return result;
}

module.exports = {
    personUpdate,
    objectFieldsList,
    objectClone,
};
