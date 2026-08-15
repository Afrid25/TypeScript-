"use strict";
const getLargerName = (name1, name2) => {
    if (name1.length > name2.length) {
        return name1;
    }
    else
        return name2;
};
console.log(getLargerName("Afrid", 'Foisal'));
