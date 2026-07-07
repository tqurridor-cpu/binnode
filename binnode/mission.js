var tree = document.getElementById("1000");





class BinNode {
    constructor(value, left = null, right = null) {
        this.value = value;
        this.left = left;
        this.right = right;
    }

    getValue() {
        return this.value;
    }

    getLeft() {
        return this.left;
    }

    getRight() {
        return this.right;
    }

    hasLeft() {
        return this.left !== null;
    }

    hasRight() {
        return this.right !== null;
    }

    setValue(value) {
        this.value = value;
    }

    setLeft(left) {
        this.left = left;
    }

    setRight(right) {
        this.right = right;
    }
}
const root = new BinNode(1)
var ezer = root
var ezer2 = root
var x = 0;
var y = 0;
var idnum = 0;
var left = document.getElementById("255")
var right = document.getElementById("256")
var l_val = left.value
var r_val = right.value

buildtree(root, 750, 10, 300)
function get_tree() {
    l_val = left.value
    r_val = right.value
    if(l_val > 0 && l_val < 100)
        ezer2.setLeft(new BinNode(l_val));
    else
        ezer2.setLeft(null)
    if (r_val > 0 && r_val < 100)
        ezer2.setRight(new BinNode(r_val));
    else
        ezer2.setRight(null)
    tree.innerHTML = ""
    idnum = 0
     buildtree(root, 750, 10, 300)
}
function buildtree(root, x, y, a) {
    idnum++
    if (a < 20)
        a=20
    if (root != null) {
        if (y < 361) {
            var deg = Math.atan(40 / (a - a / 10))
            tree.innerHTML += "<div id='"+idnum.toString()+"' style='margin-left:" + x + "px;margin-top:" + y + "px;position:absolute;width:'50px;'' onclick='cezer(this)' >" + root.getValue() + "</div>"
        }
        if (y < 301) {
            if (root.getLeft() != null) {
                tree.innerHTML += "<div style='position:absolute; background-image:url(log.png);width:" + (a - a / 10) + "px;height:5px;margin-left:" + (x - a + a / 10) + "px;margin-top:" + (y + 50) + "px; rotate:-" + deg + "rad;'> </div>"
            }
            if (root.getRight() != null) {
                tree.innerHTML += "<div style='position:absolute; background-image:url(log.png);width:" + (a - a / 10) + "px;height:5px;margin-left:" + (x + x / 60) + "px;margin-top:" + (y + 50) + "px; rotate:" + deg + "rad;'> </div>"
            }
            buildtree(root.getLeft(), x - a, y + 60, a / 2)
            buildtree(root.getRight(), x + a, y + 60, a / 2)
        }
    }
        tree.innerHTML += "</div>"
}

function cezer(e) {
    p = document.getElementById("" + e.id + "").style.marginLeft
    fezer(root, p,750,300)
    get_tree()
}
function fezer(ezer, p,x,a) {
    if (ezer != null) {
        if (x + "px" == p) {
            ezer2 = ezer
        }
        fezer(ezer.getLeft(), p,x-a,a/2)
        fezer(ezer.getRight(), p,x+a,a/2)
    }
}
function set_tree1(ezer2, l_val) {
    tree.innerHTML = ""
    if (l_val > 0.1) {
        ezer2.setLeft(new BinNode(l_val));
        ezer2.setRight(new BinNode(l_val));
        set_tree1(ezer2.getLeft(), l_val / 2)
        set_tree1(ezer2.getRight(), l_val / 2)
        idnum = 0
    }
}
function set_tree2(ezer2, l_val) {
    tree.innerHTML = ""
    if (l_val < 33) {
        ezer2.setLeft(new BinNode(l_val));
        ezer2.setRight(new BinNode(l_val));
        set_tree2(ezer2.getLeft(), l_val * 2)
        set_tree2(ezer2.getRight(), l_val * 2)
        idnum = 0
    }
}
function set_tree3(ezer2, l_val,p) {
    tree.innerHTML = ""
    if (p < 7) {
        ezer2.setLeft(new BinNode(l_val));
        l_val++
        ezer2.setRight(new BinNode(l_val));
        set_tree3(ezer2.getLeft(), (l_val-1)*2, p + 1)
        set_tree3(ezer2.getRight(), (l_val) * 2, p + 1)
        idnum= 0
    }
}