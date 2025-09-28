function calculateResult() {
      const score = parseFloat(document.getElementById('score').value);
      const attendance = parseFloat(document.getElementById('attendance').value);
      let output = '';

      // 1. Validate score
      if (isNaN(score)) {
        output = '❌ Please enter a valid score.';
        document.getElementById('output').innerHTML = output;
        return;
      }

      // 2. Pass/Fail
      const passStatus = score >= 35 ? '✅ Pass' : '❌ Fail';
      output += `📊 Result: ${passStatus}<br>`;

      // 3. Grade assignment
      let grade = '';
      if (score >= 90) {
        grade = 'A';
      } else if (score >= 75) {
        grade = 'B';
      } else if (score >= 50) {
        grade = 'C';
      } else {
        grade = 'F';
      }
      output += `🎯 Grade: ${grade}<br>`;

      // 4. Award type
      let award = '';
      switch (grade) {
        case 'A': award = '🥇 Gold Medal'; break;
        case 'B': award = '🥈 Silver Medal'; break;
        case 'C': award = '📜 Certificate'; break;
        case 'F': award = '💡 Try Again'; break;
        default: award = 'Unknown';
      }
      output += `🏆 Award: ${award}<br>`;

      // 5. Scholarship eligibility
      const scholarship = score >= 90 ? '🎉 Scholarship Eligible' : '❌ Not Eligible';
      output += `🎓 Scholarship: ${scholarship}<br>`;

      // 6. Best Student Award
      if (score >= 90 && attendance >= 80) {
        output += `🌟 Special Honor: 🏅 Best Student Award<br>`;
      }

      document.getElementById('output').innerHTML = output;
    }