// Initial library data
let libraryData = {}


function manageLibrary(actions, data) {
    let results = [];

    for (let i = 0; i < actions.length; i++) {
        const currentAction = actions[i];
        const currentData = data[i];
        
        switch (currentAction) {
            case 'printBooks':
                // Write your code here
            case 'printReaders':
                // Write your code here
            default:
                results.push("Invalid action!");
        }
    }
    return results;
}

