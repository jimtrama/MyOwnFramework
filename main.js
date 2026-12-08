
const Component = require("./Component.js");
const Module = require("./Module.js");

class ComponentA extends Component {
    constructor() {
        super("./a.html",ComponentA.prototype);
        this.name = "Jim";
        this.users = ["Jim", "Tram", "Jane"];
    }

    lastname(){ return "Tramantzas"; };

}

class ComponentB extends Component {
    constructor() {
        super("./b.html",ComponentB.prototype);
        this.name = "B";
    }

    lastname(){ return "Tramantzas"; };

}


let compA = new ComponentA();
let compB = new ComponentB();
let mod = new Module(compA,compB);
compA.inform(mod);
const result  = compA.print();

console.log(result);