// get nested property and values



const college = {
    name: 'vnc',
    class: ['10', '11', '12', '7'],
    events: ['science fair', 'bijoy dibos', '21 feb'],
    unique: {
        color: 'blue',
        result: {
            gpa: 5,
            merit: 'top',
            subject: 'all',
        }

    }

}


college.unique.result.merit = 'super top';
const newResult = college.unique.result.merit;
console.log(college['unique'].result.merit);

college.events = '16th december';
console.log(college.events);


delete college.unique.result.subject;   // delete a property
console.log(college);
