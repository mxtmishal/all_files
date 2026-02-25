//  import React from "react";

//  const Child = React.memo(({name}) => {
//     console.log("Child rendered")
//     return (
//         <div>{name}</div>
//     )
// })

// export default Child;

//////////////////////////////////////////////

 import React from "react";

 const Child = React.memo(({handlechange}) => {
    console.log("Child rendered")
    //handlechange
    return (
        <div>{name}</div>
    )
})

export default Child;
