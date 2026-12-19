//brainfuck interpriter V1 (cleaner code)
let code = prompt("enter code");
let hasIO = false;
let inp ="x";let inppos=0;
let out="";
let clv=""//cl=current letter value
console.log(code);
code=code+"x";


for(let i=0;i<code.length-1;i++){
    if (code[i]=="."||code[i]==","){
        hasIO=true;
        console.log("hasIO");
        break}
}


let asciiTable=["null"]
if(hasIO){
    inp = prompt("enter input");
    //asciiTable made with gemini (rest of the code is made by me though)
    asciiTable = [
  "\x00", "\x01", "\x02", "\x03", "\x04", "\x05", "\x06", "\x07", // 0-7
  "\b",   "\t",   "\n",   "\x0B", "\f",   "\r",   "\x0E", "\x0F", // 8-15
  "\x10", "\x11", "\x12", "\x13", "\x14", "\x15", "\x16", "\x17", // 16-23
  "\x18", "\x19", "\x1A", "\x1B", "\x1C", "\x1D", "\x1E", "\x1F", // 24-31
  " ",    "!",    "\"",   "#",    "$",    "%",    "&",    "'",    // 32-39
  "(",    ")",    "*",    "+",    ",",    "-",    ".",    "/",    // 40-47
  "0",    "1",    "2",    "3",    "4",    "5",    "6",    "7",    // 48-55
  "8",    "9",    ":",    ";",    "<",    "=",    ">",    "?",    // 56-63
  "@",    "A",    "B",    "C",    "D",    "E",    "F",    "G",    // 64-71
  "H",    "I",    "J",    "K",    "L",    "M",    "N",    "O",    // 72-79
  "P",    "Q",    "R",    "S",    "T",    "U",    "V",    "W",    // 80-87
  "X",    "Y",    "Z",    "[",    "\\",   "]",    "^",    "_",    // 88-95
  "`",    "a",    "b",    "c",    "d",    "e",    "f",    "g",    // 96-103
  "h",    "i",    "j",    "k",    "l",    "m",    "n",    "o",    // 104-111
  "p",    "q",    "r",    "s",    "t",    "u",    "v",    "w",    // 112-119
  "x",    "y",    "z",    "{",    "|",    "}",    "~",    "\x7F", // 120-127
  "\x80", "\x81", "\x82", "\x83", "\x84", "\x85", "\x86", "\x87", // 128-135
  "\x88", "\x89", "\x8A", "\x8B", "\x8C", "\x8D", "\x8E", "\x8F", // 136-143
  "\x90", "\x91", "\x92", "\x93", "\x94", "\x95", "\x96", "\x97", // 144-151
  "\x98", "\x99", "\x9A", "\x9B", "\x9C", "\x9D", "\x9E", "\x9F", // 152-159
  "\xA0", "¡",    "¢",    "£",    "¤",    "¥",    "¦",    "§",    // 160-167
  "¨",    "©",    "ª",    "«",    "¬",    "\xAD", "®",    "¯",    // 168-175
  "°",    "±",    "²",    "³",    "´",    "µ",    "¶",    "·",    // 176-183
  "¸",    "¹",    "º",    "»",    "¼",    "½",    "¾",    "¿",    // 184-191
  "À",    "Á",    "Â",    "Ã",    "Ä",    "Å",    "Æ",    "Ç",    // 192-199
  "È",    "É",    "Ê",    "Ë",    "Ì",    "Í",    "Î",    "Ï",    // 200-207
  "Ð",    "Ñ",    "Ò",    "Ó",    "Ô",    "Õ",    "Ö",    "×",    // 208-215
  "Ø",    "Ù",    "Ú",    "Û",    "Ü",    "Ý",    "Þ",    "ß",    // 216-223
  "à",    "á",    "â",    "ã",    "ä",    "å",    "æ",    "ç",    // 224-231
  "è",    "é",    "ê",    "ë",    "ì",    "í",    "î",    "ï",    // 232-239
  "ð",    "ñ",    "ò",    "ó",    "ô",    "õ",    "ö",    "÷",    // 240-247
  "ø",    "ù",    "ú",    "û",    "ü",    "ý",    "þ",    "ÿ"     // 248-255
];
}

let grid=[0];
let skips=0; //how many [ the ] will skip
let scell=0;//selected cell
let spot=0;//where on code to read

//for (let i=0; i<code.length;i++){
//    console.log(code[i]);
//}


while(true){
    if (spot>=code.length-1){break}
    
    if(code[spot]==">"){
        scell+=1;
        if(scell>grid.length-1){grid.push(0)}
    }
    else if(code[spot]=="<"){
        scell-=1;
        if(scell<0){scell=0}
    }

        
    else if(code[spot]=="+"){
        grid[scell]+=1
        if(grid[scell]>255){grid[scell]=0}
    }
    
    
    else if(code[spot]=="-"){
        grid[scell]-=1
        if(grid[scell]<0){grid[scell]=255}
    }
    
    
    else if(code[spot]=="]"){
        if(grid[scell]!=0){
        skips=1; 
        while(true){
            
            spot-=1;
            
            if (spot<0){spot=code.length;
                        console.log("] with no read [");
                        break}
                
            else if (code[spot]=="["){skips-=1}
            else if (code[spot]=="]"){skips+=1}
            if (skips<=0){break}

            
        }}}
        
    else if(code[spot]=="["){
        if(grid[scell]==0){
            skips=1
            while(true){
            spot+=1
            if(spot>code.length-1){console.log("[ with no read ]");break}
             else if (code[spot]=="]"){skips-=1}
            else if (code[spot]=="["){skips+=1}
            if(skips<=0){break}
            }
        
        }
    }
    
    


        
    else if(hasIO){
        
        if(code[spot]=="."){
            out+=asciiTable[grid[scell]];
        }

            
        else if(code[spot]==","){
            clv=0
            if (inppos<inp.length){
            for(let i=0;i<asciiTable.length;i++){
                if(inp[inppos]==asciiTable[i]){
                    clv=i;
                    break}
            }}inppos+=1;
            grid[scell]=clv;
        }
    }
    spot+=1;
}
console.log("end of program");
console.log(grid);
if(hasIO){console.log(out);}

alert(grid);

if(hasIO){
    alert(out);
}