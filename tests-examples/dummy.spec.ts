import {test} from '@playwright/test'

// A new test can be declared in the following overload ways:
// 1. test(title , body)
// 2. test(title , details , body)

// In the above, title is a string , details is an object contains tags & annotation details
// body is a function which accepts two parameters -> Fixtures(object) which is mandatory & TestInfo (Optional)
// The above 2 parameters are written in this way -> ({page} , TestInfo) {...}


test("Sample Test Case 1", 
    {tag:"@smoke", annotation: {
                            type: 'issue',
                            description: 'Dummy Test for Login',
                               }
    }, 
    async ({page , browser}, TestInfo) => {
        await page.goto('https://www.linkedin.com/in/abilashch/')
        //console.log("Global Level - ", TestInfo.config) // Just Printing all the config details using TestInfo
        //console.log("Project Level - ", TestInfo.project) // To Print Project config of the Test
        console.log(TestInfo.annotations) // To get the Annotations
        console.log(TestInfo.workerIndex) // To get the worker index of the worker assigned
        console.log(TestInfo.parallelIndex) // To get the parallelIndex of the fullyParallel process

    }
)


