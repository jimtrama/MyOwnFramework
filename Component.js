const fs = require('node:fs');
class Component {
    constructor(url, classData) {
        this.data = fs.readFileSync(url, 'utf8');
        this.classData = classData;
    }

    inform(mod) {
        this.mod = mod;
    }

    print() {
        const lines = this.data.split("\n");
        let vars = [];
        let forvars = [];
        let forvarsItems = [];
        let forvarsItemsIndexs = [];
        let componetCleaning = [];
        for (let i = 0; i < lines.length; i++) {
            let buffer = "";
            let varname = "";
            let forvarname = "";
            let forLoopStarted = false;
            for (const c of lines[i]) {
                if (c == " ") {
                    continue;
                }
                if (c == "}" && varname != "") {
                    buffer = "";
                    if (varname.includes("(")) {
                        varname = varname.replace("(", "");
                        varname = varname.replace(")", "");
                    }
                    vars.push(varname);
                    varname = "";
                }
                if (buffer.includes("of") && forvarname != "" && !forLoopStarted) {
                    forvarsItems.push(forvarname.replace("of", "").replace('"', ""));
                    forLoopStarted = true;
                    forvarname = "";
                }
                if (buffer.includes('*for="') && buffer.includes("of") && forvarname != "" && buffer.includes(';')) {
                    forvars.push(forvarname.replace('"', "").replace(';', ""));
                    forvarname = "";
                    buffer = "";
                    forLoopStarted = false;
                    forvarsItemsIndexs.push(i);
                }
                if (buffer.includes("{{")) {
                    varname += c;
                }
                if (buffer.includes('*for=')) {
                    forvarname += c;
                }
                buffer += c;

            }
            if (!!this.mod) {
                for (const component of this.mod.components) {
                    if (lines[i].includes(`<${component.constructor.name}>`)) {
                        lines[i] = lines[i].replace(`<${component.constructor.name}>`, component.print());
                        componetCleaning.push(`</${component.constructor.name}>`);
                        if (lines[i].includes(componetCleaning[componetCleaning.length - 1])) {
                            lines[i] = lines[i].replace(componetCleaning[componetCleaning.length - 1], "");
                            componetCleaning.splice(componetCleaning.length - 1, 1);
                        }
                    }
                }
            }

            for (let j = 0; j < componetCleaning.length; j++) {
                if (lines[i].includes(componetCleaning[j])) {
                    lines[i] = lines[i].replace(componetCleaning[j], "");
                    componetCleaning.splice(j, 1);
                    j--;
                }
            }

            for (const varname of vars) {
                if (this.hasOwnProperty(varname) && typeof this[varname] === typeof "") {
                    lines[i] = lines[i].replace(`{{${varname}}}`, this[varname]);
                } else if (Object.getOwnPropertyNames(this.classData).includes(varname) && typeof this[varname] === typeof (() => { }) && typeof this[varname]() === typeof "") {
                    lines[i] = lines[i].replace(`{{${varname}()}}`, this[varname]());
                } else if (forvarsItems.indexOf(varname) !== -1 && this.hasOwnProperty(forvars[forvarsItems.indexOf(varname)]) && Array.isArray(this[forvars[forvarsItems.indexOf(varname)]])) {
                    let removedForLine = "";
                    let start = false;
                    const index = forvarsItemsIndexs[forvarsItems.indexOf(varname)]
                    for (const c of lines[index]) {
                        if (c == "*") {
                            start = true;
                        }
                        if (start) {
                            removedForLine += c;
                        }
                        if (c == ";") {
                            break;
                        }

                    }
                    lines[index] = lines[index].replace(removedForLine + '"', "");
                    let stopIndex = -1;
                    for (let y = index + 1; y < lines.length; y++) {
                        if (lines[y].includes("</")) {
                            stopIndex = y;
                            break;
                        }
                    }

                    const templateToAdd = []
                    for (let y = index; y <= stopIndex; y++) {
                        templateToAdd.push(lines[y]);
                    }
                    let finalTemplate = [];
                    for (const item of this[forvars[forvarsItems.indexOf(varname)]]) {
                        for (const line of templateToAdd) {
                            let newLine = line.replace(`{{${varname}}}`, item);
                            finalTemplate.push(newLine);
                        }
                    }
                    lines.splice(index, stopIndex - index + 1, ...finalTemplate);
                    forvars.splice(forvarsItems.indexOf(varname), 1);
                    forvarsItems.splice(forvarsItems.indexOf(varname), 1);
                    forvarsItemsIndexs.splice(forvarsItems.indexOf(varname), 1);

                }
            }
        }
        return lines.join("\n");
    }
}
module.exports = Component;