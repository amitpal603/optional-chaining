// optional chaining

const user = {
    profile: {
       name: "Amit Pal"
    }
}

const result = user?.profile?.name
// console.log(result);

const city = user?.address?.city

// console.log(city);

const user1 = {
    
   value: [{id: 1,value:34}],
}

const ress = user1?.value[0]?.value
// console.log(ress);

const profile = {
    name:'amit pal',
    age: 19,
    address:{
        state:'utter pardesh',
        city:'varanasi',
        pinCode: 221305,
        HomeLocation:['Varanasi','Lucknow', 'Delhi',{countries:'india'}]
    },
    greet() {
        console.log(`Hello ${this.address?.city}`);
        
    }
}

const result2 = profile?.greet?.()

// console.log(result2);

const result3 = profile?.address?.countries?? 'India' // nullish coaliscing operator
console.log(result3);



