const fs = require('fs');
const path = require('path');

class CustomReporter {
  constructor() {
    this.results = [];
    this.testCounter = 0;
    this.testData = new Map();
  }

  onBegin(config, suite) {
    console.log('\n🚀 Starting Test Execution...\n');
    this.loadTestData();
  }

  loadTestData() {
    // Load test data from test files
    const testFiles = [
      path.join(process.cwd(), 'tests', 'positive-functional.spec.js'),
      path.join(process.cwd(), 'tests', 'negative-functional.spec.js')
    ];

    testFiles.forEach(filePath => {
      if (fs.existsSync(filePath)) {
        const content = fs.readFileSync(filePath, 'utf8');
        this.parseTestData(content);
      }
    });
  }

  parseTestData(content) {
    // Match test blocks with input and expertOutput
    const testBlocks = content.split(/test\(/);
    
    testBlocks.forEach(block => {
      const titleMatch = block.match(/^'((?:Pos_Fun_|Neg_Fun_)\d+:[^']+)'/);
      if (!titleMatch) return;
      
      const testTitle = titleMatch[1];
      const inputMatch = block.match(/const\s+input\s*=\s*'([^']+)'/);
      const expertOutputMatch = block.match(/const\s+expertOutput\s*=\s*'([^']+)'/);
      
      if (inputMatch && expertOutputMatch) {
        this.testData.set(testTitle, {
          input: inputMatch[1],
          expertOutput: expertOutputMatch[1]
        });
      }
    });
  }

  onTestEnd(test, result) {
    this.testCounter++;
    const testId = this.extractTestId(test.title);
    const status = result.status === 'passed' ? '✅ PASS' : '❌ FAIL';
    
    // Console output - simple and clean
    console.log(`${testId} - ${status}`);

    // Get test data
    const testInfo = this.testData.get(test.title) || { input: 'N/A', expertOutput: 'N/A' };
    const actualOutput = this.extractActualOutput(test, result, testInfo.expertOutput);

    this.results.push({
      id: testId,
      input: testInfo.input,
      expertOutput: testInfo.expertOutput,
      actualOutput: actualOutput,
      status: result.status === 'passed' ? 'PASS' : 'FAIL'
    });
  }

  onEnd(result) {
    const passed = this.results.filter(r => r.status === 'PASS').length;
    const failed = this.results.filter(r => r.status === 'FAIL').length;
    const total = this.results.length;
    
    console.log(`\n📊 Test Summary: ${passed} passed, ${failed} failed, ${total} total\n`);
    this.generateMarkdownReport();
  }

  extractTestId(title) {
    const match = title.match(/((?:Pos_Fun_|Neg_Fun_)\d+)/);
    return match ? match[1] : title;
  }

  extractActualOutput(test, result, expertOutput) {
    if (result.status === 'passed') {
      return expertOutput;
    }
    
    // First, try to extract from test annotations (our custom attachment)
    if (test.annotations && test.annotations.length > 0) {
      const actualOutputAnnotation = test.annotations.find(a => a.type === 'actual-output');
      if (actualOutputAnnotation && actualOutputAnnotation.description) {
        return actualOutputAnnotation.description;
      }
    }
    
    // Try to extract from error message
    if (result.error && result.error.message) {
      // Match the Received line in error message
      const receivedMatch = result.error.message.match(/Received:\s*"([^"]*)"/s);
      if (receivedMatch) {
        return receivedMatch[1];
      }
      
      // Check for timeout error
      if (result.error.message.includes('Test timeout')) {
        return 'Test timeout - input too long';
      }
    }
    
    return 'Error occurred';
  }

  generateMarkdownReport() {
    const reportPath = path.join(process.cwd(), 'testresult.md');
    let content = '# Test Results\n\n';
    content += `**Generated:** ${new Date().toLocaleString()}\n\n`;
    content += `**Total Tests:** ${this.results.length}\n`;
    const passed = this.results.filter(r => r.status === 'PASS').length;
    const failed = this.results.filter(r => r.status === 'FAIL').length;
    content += `**Passed:** ${passed} | **Failed:** ${failed}\n\n`;
    content += `---\n\n`;

    this.results.forEach((test, index) => {
      content += `## ${test.id}\n\n`;
      content += `**Input:** ${test.input}\n\n`;
      content += `**Expert Output:** ${test.expertOutput}\n\n`;
      content += `**Actual Output:** ${test.actualOutput}\n\n`;
      content += `**Result:** ${test.status}\n\n`;
      content += `---\n\n`;
    });

    fs.writeFileSync(reportPath, content, 'utf8');
    console.log(`📝 Detailed report saved to: testresult.md\n`);
  }
}

module.exports = CustomReporter;
