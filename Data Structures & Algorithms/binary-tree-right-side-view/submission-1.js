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

    rightSideView(root) {
        let result = [];

        function dfs(root, level) {
            if (root === null) {
                return;
            }

            if (result.length < level) {
                result.push(root.val);
            }

            dfs(root.right, level + 1);
            dfs(root.left, level + 1);
        }

        dfs(root, 1);

        return result;
    }
}
