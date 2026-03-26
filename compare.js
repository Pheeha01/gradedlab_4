let expected = document.getElementById('expected');
let actual = document.getElementById('actual');
let compareBtn = document.getElementById('compare-btn');
let clearBtn = document.getElementById('clear-btn');
let result = document.getElementById('result');

compareBtn.addEventListener('click', function(){
    result.innerHTML = ''; 


    if(expected.value.trim() === '' || actual.value.trim() === ''){
        li.textContent = "Please enter text in both areas";
        result.appendChild(li);
        return;
    }

    let expectedLines = expected.value.split('\n');
    let actualLines = actual.value.split('\n');
    let ol = document.createElement('ol')

    if(expectedLines.length !== actualLines.length){
        let li = document.createElement("li")
        li.textContent = `Lengths differ: < ${expectedLines.length}, > ${actualLines.length}`;
        ol.appendChild(li);
        result.appendChild(ol)
        result.classList.add('change');
    }

    let differencesFound = false;

    for (let i = 0; i < expectedLines.length; i++) {
        if (expectedLines[i] !== actualLines[i]) {
            let li = document.createElement("li")
            differencesFound = true;
            li += `Line ${i+1}:\n< ${expectedLines[i]}\n> ${actualLines[i]}`;
            ol.appendChild(li);
        }
    }

    if (differencesFound) {
        let li = document.createElement("li")
        for (let i = 0; i < expectedLines.length; i++) {
            if (expectedLines[i] !== actualLines[i]) {
                let li = document.createElement("li")
                li += `Line ${i+1}:\n< ${expectedLines[i]}\n> ${actualLines[i]}`;
                ol.appendChild(li);
            }
        }
        result.classList.add('change');
        ol.insertBefore(li, ol.firstChild);
        result.appendChild(ol);
    } else {
        let li = document.createElement("li")
        li.textContent = "No differences found";
        result.appendChild(li);
        result.classList.add('nochange');
    }
});

clearBtn.addEventListener('click', function(){
    expected.value = '';
    actual.value = '';
    result.innerHTML = '';
    result.classList.remove('change','nochange');
});
