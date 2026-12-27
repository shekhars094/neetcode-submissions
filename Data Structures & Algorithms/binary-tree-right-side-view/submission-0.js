/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number[]}
     */

    preOrder(root, level, result) {
        if (root === null) {
            return
        }

        if (result.length < level) {
            result.push(root.val)
        }

        this.preOrder(root.right, level + 1, result);
        this.preOrder(root.left, level + 1, result);
    }


    rightSideView(root) {
        let result = [];

        this.preOrder(root, 1, result);

        return result;
    }
}
