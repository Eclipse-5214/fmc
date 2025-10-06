var pTable = [
    ["H", 1.008],
    ["He", 4.003],
    ["Li", 6.941],
    ["Be", 9.012],
    ["B", 10.811],
    ["C", 12.011],
    ["N", 14.007],
    ["O", 15.999],
    ["F", 18.998],
    ["Ne", 20.18],
    ["Na", 22.99],
    ["Mg", 24.305],
    ["Al", 26.982],
    ["Si", 28.086],
    ["P", 30.974],
    ["S", 32.066],
    ["Cl", 35.453],
    ["Ar", 39.948],
    ["K", 39.098],
    ["Ca", 40.078],
    ["Sc", 44.956],
    ["Ti", 47.867],
    ["V", 50.942],
    ["Cr", 51.996],
    ["Mn", 54.938],
    ["Fe", 55.845],
    ["Co", 58.933],
    ["Ni", 58.693],
    ["Cu", 63.546],
    ["Zn", 65.38],
    ["Ga", 69.723],
    ["Ge", 72.631],
    ["As", 74.922],
    ["Se", 78.971],
    ["Br", 79.904],
    ["Kr", 84.798],
    ["Rb", 84.468],
    ["Sr", 87.62],
    ["Y", 88.906],
    ["Zr", 91.224],
    ["Nb", 92.906],
    ["Mo", 95.95],
    ["Tc", 98.907],
    ["Ru", 101.07],
    ["Rh", 102.906],
    ["Pd", 106.42],
    ["Ag", 107.868],
    ["Cd", 112.414],
    ["In", 114.818],
    ["Sn", 118.711],
    ["Sb", 121.76],
    ["Te", 127.6],
    ["I", 126.904],
    ["Xe", 131.294],
    ["Cs", 132.905],
    ["Ba", 137.328],
    ["La", 138.905],
    ["Ce", 140.116],
    ["Pr", 140.908],
    ["Nd", 144.931],
    ["Pm", 150.36],
    ["Sm", 151.964],
    ["Eu", 157.25],
    ["Gd", 157.25],
    ["Tb", 158.925],
    ["Dy", 164.93],
    ["Ho", 167.259],
    ["Er", 168.934],
    ["Tm", 173.055],
    ["Yb", 173.055],
    ["Lu", 174.967],
    ["Hf", 178.49],
    ["Ta", 180.948],
    ["W", 183.84],
    ["Re", 186.207],
    ["Os", 190.23],
    ["Ir", 192.217],
    ["Pt", 195.085],
    ["Au", 196.967],
    ["Hg", 200.592],
    ["Tl", 204.383],
    ["Pb", 207.2],
    ["Bi", 208.98],
    ["Po", 208.982],
    ["At", 209.987],
    ["Rn", 222.018],
    ["Fr", 223.02],
    ["Ra", 226.025],
    ["Ac", 227.028],
    ["Th", 232.038],
    ["Pa", 231.036],
    ["U", 238.029],
    ["Np", 237.048],
    ["Pu", 244.064],
    ["Am", 243.061],
    ["Cm", 247.07],
    ["Bk", 247.07],
    ["Cf", 251.08],
    ["Es", 254],
    ["Fm", 257.095],
    ["Md", 258.1],
    ["No", 259.101],
    ["Lr", 262],
    ["Rf", 261],
    ["Db", 262],
    ["Sg", 266],
    ["Bh", 264],
    ["Hs", 269],
    ["Mt", 268],
    ["Ds", 269],
    ["Rg", 272],
    ["Cn", 277],
    ["Nh", 286],
    ["Fl", 289],
    ["Mc", 289],
    ["Lv", 293],
    ["Ts", 294],
    ["Og", 295],
];

function calc() {
    var inp = document.getElementById("inp").value + "X";

    var elements = [];
    var inputs = [];
    var parO = [];
    var parOC = 0;
    var parC = [];
    var parCC = 0;
    var curEl = "";
    var muls = [];
    var mul = 1;
    var mu = 0;
    var parm = 0;
    var count = 0;
    var len = 0;
    var output = 0;
    var pc = [];
    var per = "";

    //parse text

    if (inp !== "") {
        for (var j = 0; j < inp.length; j++) {
            if (/[(]/.test(inp.charAt(j))) {
                parO[parOC] = j;
                parOC++;
            } else if (/[)]/.test(inp.charAt(j))) {
                parC[parCC] = j;
                parCC++;
            }
        }

        for (var i = 0; i < inp.length; i++) {
            if (/[A-Z]/.test(inp.charAt(i))) {
                if (count !== 0) {
                    elements[count - 1] = curEl;

                    for (var h = 0; h < 100; h++) {
                        if (/\d/.test(inp.charAt(i + 1 + h - len))) {
                            mu = mu + inp.charAt(i + 1 + h - len);
                        } else if (!/[a-z]/.test(inp.charAt(i + 1 + h - len))) {
                            break;
                        }
                    }

                    if (mu !== 0) {
                        mul = mul * Number(mu);
                    }
                    mu = 0;

                    for (var k = 0; k < parO.length; k++) {
                        if (i - len > parO[k] && i - len < parC[k]) {
                            for (var p = 0; p < 100; p++) {
                                if (/\d/.test(inp.charAt(parC[k] + 1 + p))) {
                                    parm = parm + inp.charAt(parC[k] + 1 + p);
                                } else {
                                    break;
                                }
                            }
                            if (parm !== 0) {
                                mul = mul * Number(parm);
                            }
                            parm = 0;
                        }
                    }

                    muls[count - 1] = mul;
                }
                curEl = "";
                mul = 1;
                len = 0;
                count += 1;
                curEl = curEl + inp.charAt(i);
            } else if (/[a-z]/.test(inp.charAt(i))) {
                curEl = curEl + inp.charAt(i);
            }
            len++;
        }
    }

    console.log("-------------------");
    console.log("Atomic Mass");
    console.log("-------------------");

    for (var m = 0; m < pTable.length; m++) {
        for (var l = 0; l < elements.length; l++) {
            if (elements[l] === pTable[m][0]) {
                console.log(elements[l] + " " + pTable[m][1] + " " + muls[l]);
                inputs[l * 2] = pTable[m][1];
            }
        }
    }

    for (var n = 0; n < muls.length; n++) {
        inputs[n * 2 + 1] = muls[n];
    }

    console.log("-------------------");
    console.log("Multiplied Mass");
    console.log("-------------------");

    //calculations

    for (var o = 0; o < inputs.length / 2; o++) {
        console.log(elements[o] + " " + inputs[o * 2] * inputs[o * 2 + 1]);
        pc[o] = inputs[o * 2] * inputs[o * 2 + 1];
        output = output + inputs[o * 2] * inputs[o * 2 + 1];
    }

    console.log("-------------------");
    console.log("% Composition");
    console.log("-------------------");

    for (var q = 0; q < pc.length; q++) {
        console.log(elements[q] + " " + (pc[q] / output) * 100);
        per = per + "% composition of " + elements[q] + " is " + (pc[q] / output) * 100 + "<br>";
    }

    console.log("-------------------");
    console.log("Formula Mass");
    console.log("-------------------");

    console.log(output);

    document.getElementById("out").innerHTML = "Answer: " + output + " g/mol";
    document.getElementById("per").innerHTML = per;
}
