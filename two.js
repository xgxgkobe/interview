 function ListNode(val, next) {
     this.val = (val===undefined ? 0 : val)
     this.next = (next===undefined ? null : next)
 }

 const head = new ListNode(1, null);
 head.next = new ListNode(2, null);
 head.next.next = new ListNode(3, null);
 head.next.next.next = new ListNode(4, null);
 head.next.next.next.next = new ListNode(5, null);

var removeNthFromEnd = function(head, n) {
    let dumy = new ListNode(null, head);
    let left = head, right = head, index = n;
    while (index > 0) {
        index --;
        right = right.next;
    }
    while (right) {
        right = right.next;
        if (right) {
            left = left.next;
        }
    }
    left.next = left.next.next;
    return dumy.next;
};

// console.log(removeNthFromEnd(head, 2));
var findMedianSortedArrays = function(nums1, nums2) {
    let len1 = nums1.length,  len2 = nums2.length, arr = [], i = 0, j = 0;
    while (nums1[i] !== undefined || nums2[j] !== undefined) {
        if (nums1[i] === undefined) {
            arr.push(nums2[j]);
            j++;
            continue;
        }
        if (nums2[j] === undefined) {
            arr.push(nums1[i]);
            i++;
            continue;
        }
        if (nums1[i] > nums2[j]) {
            arr.push(nums2[j]);
            j++;
        } else {
           arr.push(nums1[i]);
            i++;
        }
    }
    console.log(arr);
    const mid = Math.floor((arr.length - 1) / 2);
    if (arr.length % 2 === 1) {
        return arr[mid];
    }
    return (arr[mid] + arr[mid + 1]) / 2;
};

// console.log(findMedianSortedArrays([1,2], [3,4]));

const versions1 = [
    ["1.2", "1.10", "1.1", "2.0", "2"],
    ["1.0.0", "1.0", "1", "1.0.0.1"],
    ["2.1", "10.1", "1.2", "1.10"],
    ["1.5", "1.5.0", "1.5.0.0", "1.5"]
]
const versions = ["1.5", "1.5.0", "1.5.0.0", "1.5"]

const res = versions.sort((a, b) => {
    const aArr = a.split('.');
    const bArr = b.split('.');
    while (aArr.length && b.length) {
        const v1 = aArr.shift();
        const v2 = bArr.shift();
        if (v1 !== v2) {
            return v1 - v2;
        }
    }
});
console.log(res);