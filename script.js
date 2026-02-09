
function validateInputs() {
    const fullName = document.getElementById('fullName').value.trim();
    const yearLevel = document.getElementById('yearLevel').value.trim();
    const course = document.getElementById('course').value.trim();
    const keyN = document.getElementById('keyN').value.trim();
    
   
    document.getElementById('errorMessage').textContent = '';
    
  
    if (!fullName || !yearLevel || !course || !keyN) {
        document.getElementById('errorMessage').textContent = 'Error: All fields are required!';
        return null;
    }
    

    const key = parseInt(keyN);
    if (isNaN(key) || key < 1 || key > 25) {
        document.getElementById('errorMessage').textContent = 'Error: Key must be a number between 1 and 25!';
        return null;
    }
    
    return {
        fullName: fullName.toUpperCase(),
        yearLevel: yearLevel,
        course: course.toUpperCase(),
        key: key
    };
}


function createPlaintext(fullName, yearLevel, course) {
    return `${fullName} | ${yearLevel} | ${course}`;
}


function caesarEncrypt(text, key) {
    let result = '';
    
    for (let i = 0; i < text.length; i++) {
        let char = text[i];
        
       
        if (char >= 'A' && char <= 'Z') {
 
            let x = char.charCodeAt(0) - 65;
   
            let encrypted = (x + key) % 26;

            result += String.fromCharCode(encrypted + 65);
        } else {
      
            result += char;
        }
    }
    
    return result;
}


function caesarDecrypt(text, key) {
    let result = '';
    
    for (let i = 0; i < text.length; i++) {
        let char = text[i];
        

        if (char >= 'A' && char <= 'Z') {
            
            let x = char.charCodeAt(0) - 65;
         
           
            let decrypted = (x - key + 26) % 26;

            result += String.fromCharCode(decrypted + 65);
        } else {
          
            result += char;
        }
    }
    
    return result;
}


function encryptText() {
    const inputs = validateInputs();
    if (!inputs) return;
    
    const plaintext = createPlaintext(inputs.fullName, inputs.yearLevel, inputs.course);
    const ciphertext = caesarEncrypt(plaintext, inputs.key);
    

    document.getElementById('plaintext').textContent = plaintext;
    document.getElementById('result').textContent = ciphertext;
}


function decryptText() {
    const inputs = validateInputs();
    if (!inputs) return;
    
    const plaintext = createPlaintext(inputs.fullName, inputs.yearLevel, inputs.course);
    const ciphertext = caesarEncrypt(plaintext, inputs.key);
    const decrypted = caesarDecrypt(ciphertext, inputs.key);
    

    document.getElementById('plaintext').textContent = ciphertext;
    document.getElementById('result').textContent = decrypted;
}