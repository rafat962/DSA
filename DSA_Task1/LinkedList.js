// linkedList.js

// ---------- Node ----------
function createNode(value) {
    return {
        value: value,
        next: null,
    };
}

// ---------- Linked List ----------
function createLinkedList() {
    return {
        head: null,
        length: 0,
    };
}

// ---------- Add to end ----------
function append(list, value) {
    const node = createNode(value);

    if (list.head === null) {
        list.head = node;
        list.length++;
        return;
    }

    let current = list.head;
    while (current.next !== null) {
        current = current.next;
    }

    current.next = node;
    list.length++;
}

// ---------- Add to start ----------
function prepend(list, value) {
    // TODO
    const node = createNode(value);
    node.next = list.head; //cur

    list.head = node;
    list.length++;
    /*
        {data:100,next:null}
    */
}

// ---------- Remove first occurrence ----------
function remove(list, value) {
    // TODO
    if (!list.head) return;

    if (list.head.value === value) {
        list.head = list.head.next;
        list.length--;
        return;
    }

    // search for value

    let current = list.head;
    let pre;

    while (current.value !== value) {
        pre = current;
        current = current.next;
    }

    if (current !== null) {
        pre.next = current.next;
        list.length--;
    }
}

function reverse(list) {
    // TODO
    let current = list.head;
    let previous, next;

    while (current !== null) {
        next = current.next;

        current.next = previous;

        previous = current;
        current = next;
    }
    list.head = previous;
}
// ---------- Print linked Items ----------

function printItems(list) {
    let current = list.head;
    while (current) {
        console.log(current.value);
        current = current.next;
    }
}

// ---------- TEXT ----------

let list = createLinkedList();

prepend(list, 50);
prepend(list, 100);

// remove(list, 50);
// remove(list, 100);
reverse(list);

printItems(list);
