function leftRightDifference(nums: number[]): number[] {
    let leftSum = [0];
    let rightSum = [0];
    nums.map((num, i) => {const sum = num + leftSum[i]; if(i<nums.length-1 ) leftSum.push(sum); } );
    nums.reverse().map((num, i) => {const sum = num + rightSum[i]; if(i<nums.length-1 ) rightSum.push(sum); return; } );
    rightSum = rightSum.reverse();
    const answer = leftSum.map((num, i) => num - rightSum[i] < 0 ? rightSum[i] - num : num - rightSum[i]);
    return answer;
};