// for...in: Used to loop over properties of objects
// for...of: Used to loop over values in iterable collections (like arrays)


/*  Basic Syntax

        for (const propertyName in object) {
            // code to execute
        }

*/

/*

        | Method | What it returns | Example |
|--------|------------------|---------|
| `Object.keys(obj)` | Array of keys | `["name", "age"]` |
| `Object.values(obj)` | Array of values | `["Alex", 25]` |
| `Object.entries(obj)` | Array of `[key, value]` pairs | `[["name", "Alex"], ["age", 25]]` |

*/


const mobile = {
    brand: 'samsung',
    price: 25000,
    color: 'black',
    camera: '12mp',
    isNew: true,

}

// For...in method ot find out objects

for(const prop in mobile){
    // console.log(prop);
    // console.log(mobile[prop]);
}

mobile.color = 'purple';


//  FOR...OF to find arrays


// Find keys

const keys = Object.keys(mobile);
// console.log(keys);

for(const key of keys){
   
    // console.log(values); (it will loop the whole list of values inside mobile like: [ 'samsung', 25000, 'black', '12mp', true ])

    // console.log(key, ':', mobile[key]);
    // console.log(mobile[key]);
}


// Find values

const values = Object.values(mobile);


for(const value of values){
   
   
    console.log(value);
        // console.log(mobile[key]);
}

// Find array of keys and values

const entries = Object.entries(mobile);


for(const entrie of entries){
   
   
    console.log(entrie);
        // console.log(mobile[key]);
}