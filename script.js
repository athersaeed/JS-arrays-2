// ## Array Cardio Day 2

const people = [
    { name: 'Wes', year: 1988 },
    { name: 'Kait', year: 1986 },
    { name: 'Irv', year: 1970 },
    { name: 'Lux', year: 2015 }
];

const comments = [
    { text: 'Love this!', id: 523423 },
    { text: 'Super good', id: 823423 },
    { text: 'You are the best', id: 2039842 },
    { text: 'Ramen is my fav food ever', id: 123523 },
    { text: 'Nice Nice Nice!', id: 542328 }
];

// Some and Every Checks
// Array.prototype.some() // is at least one person 19 or older?

// this is way easier to read for the next person and knows full well whats going on
const isAnyoneAdult = people.some(function (person) {
    const currentDate = new Date()
    const currentYear = currentDate.getFullYear()
    if ((currentYear - person.year) > 19) {
        return true
    }
});

// const isAnyoneAdult = people.some(person => {
//     const currentYear = (new Date()).getFullYear()
//     return currentYear - person.year >= 19;
// })

// const isAnyoneAdult = people.some(person => ((new Date()).getFullYear()) - person.year >= 19)

console.log({ isAnyoneAdult });


// Array.prototype.every() // is everyone 19 or older?

const isEveryoneAdult = people.every(function (person) {
    const currentDate = new Date()
    const currentYear = currentDate.getFullYear()
    if ((currentYear - person.year) > 19) {
        return true
    }
});

// const isEveryoneAdult = people.every(person => {
//     const currentYear = (new Date()).getFullYear()
//     return currentYear - person.year >= 19;
// })

console.log({isEveryoneAdult});


// Array.prototype.find()
// Find is like filter, but instead returns just the one you are looking for
// find the comment with the ID of 823423

const commentWithID = comments.find(comment => {
    return comment.id == 823423
})

console.log({commentWithID});



// Array.prototype.findIndex()
// Find the comment with this ID
// delete the comment with the ID of 823423

const indexID = comments.findIndex(comment => comment.id === 823423)
comments.splice(indexID, 1)

console.table(comments)