import fs from 'fs-extra';
import path from 'path';
import TurndownService from 'turndown';

/**
 * Generates markdown for multiple choice response + multiple choice with hints and feedback
 * @param {Object} full_question_data: The question data object
 * @param {Object} full_question_data.multiplechoiceresponse: Multiple choice response data
 * @param {Object} full_question_data.demandhint: Optional hint content
 * @returns {string} LiaScript markdown representation of the type 'multiple choice question'
 */
function generateMultipleChoiceMarkdown(full_question_data) {
  const questionData = full_question_data.multiplechoiceresponse;
  const choices = questionData.choicegroup.choice;
  
  let markdown = "";
  
  if (questionData.p) {
    markdown += `${questionData.p}\n`;
  }
  
  if (questionData.label) {
    markdown += `${questionData.label}\n\n`;
  }
  
  if (questionData.description) {
    markdown += `${questionData.description}\n\n`;
  }

  choices.forEach((choice) => {
    const correct = choice['@_correct'] === true ? 'X' : ' ';    
    markdown += `- [(${correct})] ${choice['#text']}\n`;
  });
  
  if (full_question_data.demandhint?.hint) {
    const demandHints = Array.isArray(full_question_data.demandhint.hint) 
      ? full_question_data.demandhint.hint 
      : [full_question_data.demandhint.hint];
    
    demandHints.forEach(hint => {
      markdown += `[[?]] ${hint}\n\n`;
    });
  }
  return markdown;
}

/**
 * Generates markdown for checkboxes + checkboxes with hints and feedback
 * @param {Object} full_question_data: The question data object
 * @param {Object} full_question_data.choiceresponse: Checkbox response content
 * @param {Object} full_question_data.demandhint: Optional hint data
 * @returns {string} LiaScript Markdown representation of the type 'checkbox' question
 */
function generateCheckboxesMarkdown(full_question_data) {
  const questionData = full_question_data.choiceresponse;
  const choices = questionData.checkboxgroup.choice;
  
  let markdown = "";
  
  if (questionData.p) {
    markdown += `${questionData.p}\n`;
  }
  
  if (questionData.label) {
    markdown += `${questionData.label}\n\n`;
  }
  
  if (questionData.description) {
    markdown += `${questionData.description}\n\n`;
  }
  
  choices.forEach((choice) => {
    const correct = choice['@_correct'] === true ? 'X' : ' ';    
    markdown += `- [[${correct}]] ${choice['#text']}\n`;
  });

  if (full_question_data.demandhint?.hint) {
    const demandHints = Array.isArray(full_question_data.demandhint.hint) 
      ? full_question_data.demandhint.hint 
      : [full_question_data.demandhint.hint];
    
    demandHints.forEach(hint => {
      markdown += `[[?]] ${hint}\n`;
    });
  }
  return markdown;
}

/**
 * Generates markdown for numerical input problems
 * @param {Object} full_question_data: The question data object
 * @param {Object} full_question_data.numericalresponse: Numerical response content
 * @returns {string} LiaScript markdown representation of the type 'numerical input' question
 */
function generateNumericalMarkdown(full_question_data) {
  const questionData = full_question_data.numericalresponse;
  const numericAnswer = questionData['@_answer'];
  
  let markdown = "";

  if (questionData.p) {
    markdown += `${questionData.p}\n`;
  }
  
  if (questionData.label) {
    markdown += `${questionData.label}\n`;
  }
  
  if (questionData.description) {
    markdown += `${questionData.description}\n\n`;
  }
  
  markdown += `[[${numericAnswer}]]\n\n`;
  
  if (questionData.responseparam) {
    markdown += `Answer tolerance: ±${questionData.responseparam['@_default']}\n\n`;
  }
  
  return markdown;
}

/**
 * Generates markdown for a text input problem
 * @param {Object} full_question_data: The question data object
 * @param {Object} full_question_data.stringresponse: String response content
 * @returns {string} LiaScript markdown representation of the type 'text input' question
 */
function generateTextMarkdown(full_question_data) {
  const questionData = full_question_data.stringresponse;
  const textAnswer = questionData['@_answer'];

  let markdown = "";

  if (questionData.p) {
    markdown += `${questionData.p}\n`;
  }
  
  if (questionData.label) {
    markdown += `${questionData.label}\n\n`;
  }
  
  if (questionData.description) {
    markdown += `${questionData.description}\n\n`;
  }
  
  markdown += `[[${textAnswer}]]\n\n`;

  if (questionData.additional_answer) {
    markdown += `Note: Alternative answer accepted but not supported in Liascript\n`;
  }

  return markdown;
}

/**
 * Generates markdown for a dropdown problem
 * @param {Object} full_question_data: The question data object
 * @param {Object} full_question_data.optionresponse: Option response content
 * @returns {string} LiaScript markdown representation of the dropdown question
 */
function generateDropdownMarkdown(full_question_data) {
  const questionData = full_question_data.optionresponse;
  const option = questionData.optioninput.option;

  let markdown = "";

  if (questionData.p) {
    markdown += `${questionData.p}\n`;
  }
  
  if (questionData.label) {
    markdown += `${questionData.label}\n`;
  }
  
  if (questionData.description) {
    markdown += `${questionData.description}\n\n`;
  }
  
  const options = option.map(option => {
    if (option['@_correct'] === 'True') {
      return `(${option['#text']})`; 
    } else {
      return option['#text']; 
    }
  });
  
  markdown += `[[${options.join(' | ')}]]\n`;

  return markdown;
}

/**
 * Generates appropriate markdown based on the problem type via switches
 * @param {Object} problemNode: The problem node object
 * @param {Object} problemNode.content: Problem node content
 * @param {string} problemNode.content.problem_type: Type of the problem
 * @param {Object} problemNode.content.full_question_data: Complete question data
 * @returns {string} LiaScript markdown representation of the different types of problem handled accordingly
 */
export function generateProblemMarkdown(problemNode) {
  const { problem_type, full_question_data } = problemNode.content;
  
  switch (problem_type) {
    case 'multiplechoiceresponse':
      return generateMultipleChoiceMarkdown(full_question_data);

    case 'choiceresponse':
      return generateCheckboxesMarkdown(full_question_data);
      
    case 'numericalresponse':
      return generateNumericalMarkdown(full_question_data);
      
    case 'stringresponse':
      return generateTextMarkdown(full_question_data);
    
    case 'optionresponse':
      return generateDropdownMarkdown(full_question_data);
  }
}

/**
 * Recursively converts the course tree structure to markdown format
 * Customises Turndown Library to convert <h1>-<h3> tags to Bold
 * @param {Object} courseTree: The course tree object containing courses, correct order and hierarchical structure
 * @param {Array} courseTree.courses: Array of course objects to process
 * @returns {string}: Generated markdown content
 */
export function recurseTree(courseTree) {
  let markdownContent = '';
  const turndownService = new TurndownService();
  //Customising TurnDown Library to Bold <h1>-<h3> tags
  turndownService.addRule('headingsToBold', {
    filter: ['h1', 'h2', 'h3'],
    replacement: function(content) {
      return `**${content}**`;
    }
  });

  function addToMarkdown(node, depth = 0) {
    const headingLevel = Math.min(depth + 1, 4);
    const hashes = '#'.repeat(headingLevel);
    
    switch (node.type) {
      case 'about':
        markdownContent += `## About\n\n`;
        if (node.children && node.children.length > 0) {
          node.children.forEach(child => {
            if (child.type === 'html' && child.content) {
              markdownContent += turndownService.turndown(child.content);
              markdownContent += '\n\n';
            }
          });
        }
        return;
        
      case 'course':
        markdownContent += `${hashes} ${node.name}\n\n`;
        break;
        
      case 'chapter':
        markdownContent += `${hashes} ${node.name}\n\n`;
        break;
        
      case 'sequential':
        markdownContent += `${hashes} ${node.name}\n\n`;
        break;
        
      case 'vertical':
        markdownContent += `<section>\n\n`;
        if (node.children) {
          node.children.forEach(child => addToMarkdown(child, depth + 1));
        }
        markdownContent += `</section>\n\n`;
        return;
        
      case 'html':
        //Stringify static to media before markdown
        const modifiedContent = node.content.replace(/\/static\//g, '/media/');
        markdownContent += turndownService.turndown(modifiedContent);
        markdownContent += '\n\n';
        break;

      case 'problem':
        markdownContent += generateProblemMarkdown(node);
        break;
        
      case 'video':
        const videoAlt = node.content['display_name']
        const videoUrl = node.content['youtube_id']
        markdownContent += `!?[${videoAlt}](https://www.youtube.com/watch?v=${videoUrl})\n\n`;
        break;
        
      default:
        markdownContent += `${hashes} ${node.type}: ${node.name}\n\n`;
    }
    
    // Recursively process children
    if (node.children && Array.isArray(node.children)) {
      node.children.forEach(child => {
        addToMarkdown(child, depth + 1);
      });
    }
  }
  
  // Process all courses
  if (courseTree.courses && Array.isArray(courseTree.courses)) {
    courseTree.courses.forEach((course, index) => {
      if (index > 0) {
        markdownContent += '---\n\n'; 
      }
      addToMarkdown(course, 0);
    });
  }
  return markdownContent; 
}

/**
 * Processes course structure and writes markdown files for each course
 * Create specifc filepath for each course to store in outputFolder with other courses
 * @param {Object} courseTree: The course tree object containing courses
 * @param {Array} courseTree.courses: Array of course objects to process
 * @param {string} [outputFolder='./outputFolder'] Output directory path
 * @returns {Promise<Array>} Promise that resolves to an array of processing results for each course
 */
export async function processCourseStructure(courseTree, outputFolder = './outputFolder') {
  try {
    const results = [];
    
    // Process each course individually
    if (courseTree.courses && Array.isArray(courseTree.courses)) {
      for (const course of courseTree.courses) {
        // Create course-specific output directory
        const courseOutputFolder = path.join(outputFolder, course.courseCode);
        await fs.ensureDir(courseOutputFolder);
        
        const outputFile = path.join(courseOutputFolder, 'course.md');

        // Generate markdown for course by course
        const markdown = recurseTree({ courses: [course] }); 
        
        await fs.writeFile(outputFile, markdown, 'utf8');

        results.push({
          outputFolder: courseOutputFolder,
          markdownFile: outputFile,
          markdownContent: markdown,
          courseName: course.name,
          courseCode: course.courseCode,
          folder: courseOutputFolder
        });
      }
    }
    return results;

  } catch (error) {
    console.error('Error processing course structure:', error);
    throw error;
  }
}


