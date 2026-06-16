// Variables and Constants
let data = [];
let main = document.getElementById("main");
let word = "music";

// https://random-word-api.herokuapp.com/word // Not working
// https://random-words-api.kushcreates.com/api?language=en&length=2&words=1 // Not working well

// https://random-words-api.vercel.app/word
// Creating a function to Fetch the data from the API
const fetchData = async (url) => {
    try {
        const res = await fetch(url);
        return await res.json();
    } catch (error) {
        console.log("Error Occured while fetching the data: ", error);
        return [];
    }
}

// Creating a function to Display the data from the API
const displayData = async () => {
    main.innerHTML = "";

    try {

        // If data is empty, we will display an error message in the HTML
        if (data && data.length == 0) {
            // If data is empty, we will display an error message in the HTML
            main.innerHTML = "<h1>Error Occured.</h1>";
            main.innerHTML += `<a href="https://www.google.com/search?q=${word}" target="_blank">Click to Google</a>`;
            return;
        }
        if (data && data.title == "No Definitions Found") {
            // If data has an error, we will display the error message in the HTML
            main.innerHTML += `<h2>${data.title}</h2>`;
            main.innerHTML += `<h3>${data.message}</h3>`;
            main.innerHTML += `<h4>${data.resolution}</h4>`;

            main.innerHTML += `<a href="https://www.google.com/search?q=${word}" target="_blank">Click to Google</a>`;
            return;
        }


        // Loop through the data to get the word, phonetics, meanings and sources
        data.forEach(dataElement => {


            howToSpeakText = '';
            let audioHTML = '';

            // Phonetics can have multiple entries, we will loop through them to get the text and audio
            dataElement.phonetics.forEach(e => {
                // For Text
                if (e.text != howToSpeakText) {
                    howToSpeakText = e.text;
                }

                // For Audio
                if (e.audio != '') {
                    audioDotArr = e.audio.split('/');
                    area = audioDotArr[audioDotArr.length - 1].split('.')[0];
                    audioHTML += `<div class="pronunciation-item">
                <span>${area}</span>
                <audio controls>
                    <source src="${e.audio}">
                    Your browser does not support the audio element. US version of the word is pronounced as "Word".
                </audio>
            </div>`
                }
            });

            // Meanings can have multiple entries, we will loop through them to get the definitions, synonyms, antonyms and examples
            htmlDefinition = "";
            meanings = dataElement.meanings;
            meanings.forEach(e => {
                e.definitions.forEach(e0 => {
                    htmlDefinition += `<p><span>${e.partOfSpeech}: </span>${e0.definition}</p>`
                    // Some definitions have synonyms, antonyms and examples, we will check if they exist and then display them
                    htmlDefinition += `<div>${e0.synonyms.length > 0 ? "<b>Synonyms: </b>" + e0.synonyms.join(", ") : ""}</div>`
                    htmlDefinition += `<div>${e0.antonyms.length > 0 ? "<b>Antonyms: </b>" + e0.antonyms.join(", ") : ""}</div>`
                    htmlDefinition += `<div>${e0.example ? "<b>Examples: </b>" + e0.example : ""}</div>`

                })
            })

            htmlDefinition += `<br>`;
            meanings.forEach(e => {
                // Some meanings have synonyms, antonyms and examples, we will check if they exist and then display them
                htmlDefinition += `<div>${e.synonyms.length > 0 ? "<b>Generic Synonyms: </b>" + e.synonyms.join(", ") : ""}</div>`;
                htmlDefinition += `<div>${e.antonyms.length > 0 ? "<b>Generic Antonyms: </b>" + e.antonyms.join(", ") : ""}</div>`;
                htmlDefinition += `<div>${e.example ? "<b>Generic Examples: </b>" + e.example : ""}</div>`

            })

            // Sources can have multiple entries, we will loop through them to get the source urls and license information
            htmlSources = "";
            dataElement.sourceUrls.forEach((e) => {
                htmlSources += `<p><a href="${e}" alt="${e}" target="_blank">${e}</a></p>`
            })

            let licenseData = dataElement.license;
            htmlSources += `<div>License: <a href="${licenseData.url}" alt="${licenseData.name}" target="_blank">${licenseData.name}</a></div>`


            // Finally, we will display the data in the HTML
            main.innerHTML += `
            <div class="word-section">
                <div class="word-title">
                    <h1>${dataElement.word}</h1>
                    <h3>${howToSpeakText}</h3>
                </div>
                <div class="pronunciation-section">
                    ${audioHTML}
                </div>
            </div>
            <div class="meaning-section">
                <div class="definition">
                    ${htmlDefinition}
                </div>

            </div>
            <div class="sources-section">
                <p class="sources">${htmlSources}</p>
            </div>
            <br />
            <a href="https://www.google.com/search?q=${dataElement.word}" target="_blank">Click to Google</a>
    `
        });



    } catch (error) {
        console.log("Error Occured while displaying the data: ", error);
    }

}

// Main Function to call the above functions
const mainFunction = async () => {
    // try {
    // word=await fetchData(`https://random-words-api.vercel.app/word`);
    // word=word.json()[0].word;
    // } catch (error) {
    //     console.log("Error Occured while fetching the random word: ", error);
    //     word = "hi";
    // }

    // My Side API is not working, so I am using a static word for now. You can replace it with the above code to get a random word from the API.
    randomNumber = Math.floor(Math.random() * words.length);
    word = words[randomNumber];
    data = await fetchData(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    displayData();
}

mainFunction();