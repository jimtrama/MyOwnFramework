class Module{
    constructor(...components) {
        this.components = components;
    }

    print(){
        console.log(this.components[0].constructor.name);
    }
}

module.exports = Module;