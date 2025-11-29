function PalindromosOtimizado(str) {

    const texto = String(str).toLowerCase();
    

    const cleanedStr = texto.replace(/[^a-z0-9]/g, '');

    let esquerda = 0;
    let direita = cleanedStr.length - 1;
    
    while (esquerda < direita) {
        if (cleanedStr[esquerda] !== cleanedStr[direita]) {
            return false;
        }
        esquerda++;
        direita--;
    }
    
    return true;
}