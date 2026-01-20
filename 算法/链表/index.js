function ListNode(val, next) {
    this.val = (val===undefined ? 0 : val)
    this.next = (next===undefined ? null : next)
}

const head = new ListNode(-3, null);
head.next = new ListNode(5, null);
head.next.next = new ListNode(-99, null);
// head.next.next.next = new ListNode(2, null);

// function removeElements(head, val) {
//     // 删除头部节点
//     while (head !== null && head.val === val) {
//         head = head.next;
//     }
//     if (head === null) return head;
//     let pre = head, cur = head.next;
//     // 删除非头部节点
//     while (cur) {
//         if (cur.val === val) {
//             pre.next = cur.next;
//         } else {
//             //此处不加类型断言时：编译器会认为pre类型为ListNode, pre.next类型为ListNode | null
//             pre = pre.next;
//         }
//         cur = cur.next;
//     }
//     return head;
// };
var deleteNode = function(head, val) {
    // console.log(11);
    // 删除头节点
    while (head && head.val === val) {
        head = head.next;
    }
    if (!head) {
        return head;
    }
    console.log(!head);
    // let pre = head, cur = head.next;
    // while (cur) {
    //     if (cur.val === val) {
    //         pre.next = cur.next;
    //     } else {
    //         pre = pre.next
    //     }
    //     cur = cur.next;
    // }
    return head;
}

console.log(deleteNode(head, -3));