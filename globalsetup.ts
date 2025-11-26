
import { FullConfig } from "@playwright/test";

async function globalSetup(config: FullConfig) { // If we want to access Full resolved config in this file, we can use like this
    //config. --> When we type config. , there are many parameters where we can access.
    console.log("Running global setup");
}

export default globalSetup;