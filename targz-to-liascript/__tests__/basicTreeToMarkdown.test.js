import fs from 'fs-extra';
import path from 'path';
import os from 'os';
import { processCourseStructure } from '../generateMarkdown.js';

const fullTree = {
  source: "./extractedinputcourses",
  courses: [
    {
      "type": "course",
      "name": "Basic Course",
      "courseCode": "AB101",
      "urlName": "S2_2025",
      "directory": "simple",
      "children": [
        {
          "type": "about",
          "children": [
            {
              "type": "html",
              "content": "<section class=\"about\">\n  <h2>About This Course</h2>\n  <p>Include your long course description here. The long course description should contain 150-400 words.</p>\n\n  <p>This is paragraph 2 of the long course description. Add more paragraphs as needed. Make sure to enclose them in paragraph tags.</p>\n</section>\n\n<section class=\"prerequisites\">\n  <h2>Requirements</h2>\n  <p>Add information about the skills and knowledge students need to take this course.</p>\n</section>\n\n<section class=\"course-staff\">\n  <h2>Course Staff</h2>\n  <article class=\"teacher\">\n    <div class=\"teacher-image\">\n      <img src=\"/static/images/placeholder-faculty.png\" align=\"left\" style=\"margin:0 20 px 0\" alt=\"Course Staff Image #1\">\n    </div>\n\n    <h3>Staff Member #1</h3>\n    <p>Biography of instructor/staff member #1</p>\n  </article>\n\n  <article class=\"teacher\">\n    <div class=\"teacher-image\">\n      <img src=\"/static/images/placeholder-faculty.png\" align=\"left\" style=\"margin:0 20 px 0\" alt=\"Course Staff Image #2\">\n    </div>\n\n    <h3>Staff Member #2</h3>\n    <p>Biography of instructor/staff member #2</p>\n  </article>\n</section>\n\n<section class=\"faq\">\n  <section class=\"responses\">\n    <h2>Frequently Asked Questions</h2>\n    <article class=\"response\">\n      <h3>What web browser should I use?</h3>\n      <p>The Open edX platform works best with current versions of Chrome, Edge, Firefox, or Safari.</p>\n      <p>See our <a href=\"https://edx.readthedocs.org/projects/open-edx-learner-guide/en/latest/front_matter/browsers.html\">list of supported browsers</a> for the most up-to-date information.</p>\n    </article>\n\n    <article class=\"response\">\n      <h3>Question #2</h3>\n      <p>Your answer would be displayed here.</p>\n    </article>\n  </section>\n</section>\n",
              "url_name": "overview"
            }
          ]
        },
        {
          "type": "chapter",
          "name": "Chapter 1",
          "children": [
            {
              "type": "sequential",
              "name": "Chapter 1 Sequential 1",
              "children": [
                {
                  "type": "vertical",
                  "name": "Chapter 1 Sequential 1 Vertical 1",
                  "children": [
                    {
                      "type": "html",
                      "content": "<p>This is simple text with no formatting.</p>",
                      "url_name": "d95819b2508d4201899993bcae0a804b"
                    },
                    {
                      "type": "html",
                      "content": "<p>This is <strong>text</strong> in with <strong>bold</strong> and <em>italic</em>.</p>",
                      "url_name": "d8efa06e418a47a4bf37118cf2c771d6"
                    },
                    {
                      "type": "html",
                      "content": "<p>Unordered Bullet points:</p>\n<ul>\n<li>Point 1</li>\n<li>Point 2</li>\n<li>Point 3</li>\n<li>Point 4</li>\n</ul>\n<p>Prdered Bullet points</p>\n<ol>\n<li>Point 1</li>\n<li>Point 2</li>\n<li>Point 3</li>\n<li>Point 4</li>\n</ol>\n<p>A <a href=\"https://www.google.com\" target=\"_blank\">Link</a>.</p>\n<p></p>",
                      "url_name": "7ef1c0c37cd84caaba458f4365efdd13"
                    },
                    {
                      "type": "html",
                      "content": "<p><img height=\"225\" width=\"300\" src=\"/static/uq_duck_meeting.jpg\" alt=\"UQ Ducks\" /></p>",
                      "url_name": "e936d0969fa54a2998be4fad6f01f07e"
                    }
                  ]
                },
                {
                  "type": "vertical",
                  "name": "Chapter 1 Sequential 1 Vertical 2",
                  "children": [
                    {
                      "type": "problem",
                      "content": {
                        "display_name": "Multiple Choice",
                        "problem_type": "multiplechoiceresponse",
                        "full_question_data": {
                          "multiplechoiceresponse": {
                            "p": "You can use this template as a guide to the simple editor markdown and OLX markup to use for multiple choice problems. Edit this component to replace this template with your own assessment.",
                            "label": "Add the question text, or prompt, here. This text is required.",
                            "description": "You can add an optional tip or note related to the prompt like this.",
                            "choicegroup": {
                              "choice": [
                                {
                                  "#text": "an incorrect answer",
                                  "@_correct": false
                                },
                                {
                                  "#text": "the correct answer",
                                  "@_correct": true
                                },
                                {
                                  "#text": "an incorrect answer",
                                  "@_correct": false
                                }
                              ],
                              "@_type": "MultipleChoice"
                            }
                          },
                          "@_display_name": "Multiple Choice",
                          "@_markdown": "null"
                        }
                      },
                      "url_name": "c9a79547ac574ee19c452c04dabbf082"
                    }
                  ]
                }
              ]
            },
            {
              "type": "sequential",
              "name": "Chapter 1 Sequential 2",
              "children": [
                {
                  "type": "vertical",
                  "name": "Chapter 1 Sequential 2 Vertical 1",
                  "children": [
                    {
                      "type": "html",
                      "content": "<p>This template is similar to the Text template. The only difference is \nthat this template opens in the Raw HTML editor rather than in the Visual\neditor.</p>\n\n<p>The Raw HTML editor saves your HTML exactly as you enter it.\nYou can switch to the Visual editor by clicking the Settings tab and \nchanging the Editor setting to Visual. Note, however, that some of your \nHTML may be modified when you save the component if you switch to the \nVisual editor.</p>\n",
                      "url_name": "90b22eca3e934415bc7f406a5ac40a97"
                    }
                  ]
                },
                {
                  "type": "vertical",
                  "name": "Chapter 1 Sequential 2 Vertical 2",
                  "children": [
                    {
                      "type": "html",
                      "content": "<p><strong>Example</strong> <em>formating</em></p>\n<ul>\n<li><em>Point 1</em></li>\n<li><em>Point 2</em></li>\n<li><em>Point 3</em></li>\n</ul>",
                      "url_name": "110ea67aa13f4d70a7576efab6938a85"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "type": "chapter",
          "name": "Chapter 2",
          "children": [
            {
              "type": "sequential",
              "name": "Chapter 2 Sequential 1",
              "children": [
                {
                  "type": "vertical",
                  "name": "MCQ Examples",
                  "children": [
                    {
                      "type": "problem",
                      "content": {
                        "display_name": "Multiple Choice",
                        "problem_type": "multiplechoiceresponse",
                        "full_question_data": {
                          "multiplechoiceresponse": {
                            "p": "You can use this template as a guide to the simple editor markdown and OLX markup to use for multiple choice problems. Edit this component to replace this template with your own assessment.",
                            "label": "Add the question text, or prompt, here. This text is required.",
                            "description": "You can add an optional tip or note related to the prompt like this.",
                            "choicegroup": {
                              "choice": [
                                {
                                  "#text": "an incorrect answer",
                                  "@_correct": false
                                },
                                {
                                  "#text": "the correct answer",
                                  "@_correct": true
                                },
                                {
                                  "#text": "an incorrect answer",
                                  "@_correct": false
                                }
                              ],
                              "@_type": "MultipleChoice"
                            }
                          },
                          "@_display_name": "Multiple Choice",
                          "@_markdown": "null"
                        }
                      },
                      "url_name": "d2bb94aa66ee4c97b5425a1ac44c9420"
                    },
                    {
                      "type": "problem",
                      "content": {
                        "display_name": "Checkboxes",
                        "problem_type": "choiceresponse",
                        "full_question_data": {
                          "choiceresponse": {
                            "p": "You can use this template as a guide to the simple editor markdown and OLX markup to use for checkboxes problems. Edit this component to replace this template with your own assessment.",
                            "label": "Add the question text, or prompt, here. This text is required.",
                            "description": "You can add an optional tip or note related to the prompt like this.",
                            "checkboxgroup": {
                              "choice": [
                                {
                                  "#text": "a correct answer",
                                  "@_correct": true
                                },
                                {
                                  "#text": "an incorrect answer",
                                  "@_correct": false
                                },
                                {
                                  "#text": "an incorrect answer",
                                  "@_correct": false
                                },
                                {
                                  "#text": "a correct answer",
                                  "@_correct": true
                                }
                              ]
                            }
                          },
                          "@_display_name": "Checkboxes",
                          "@_markdown": "null"
                        }
                      },
                      "url_name": "7df2edc460014dc5bb4e9504874b2b5b"
                    },
                    {
                      "type": "problem",
                      "content": {
                        "display_name": "Dropdown",
                        "problem_type": "optionresponse",
                        "full_question_data": {
                          "optionresponse": {
                            "p": "You can use this template as a guide to the simple editor markdown and OLX markup to use for dropdown problems. Edit this component to replace this template with your own assessment.",
                            "label": "Add the question text, or prompt, here. This text is required.",
                            "description": "You can add an optional tip or note related to the prompt like this.",
                            "optioninput": {
                              "option": [
                                {
                                  "#text": "an incorrect answer",
                                  "@_correct": "False"
                                },
                                {
                                  "#text": "the correct answer",
                                  "@_correct": "True"
                                },
                                {
                                  "#text": "an incorrect answer",
                                  "@_correct": "False"
                                }
                              ]
                            }
                          },
                          "@_display_name": "Dropdown",
                          "@_markdown": "null"
                        }
                      },
                      "url_name": "6b56b4cebc5b4760b1f6a9704e652c2c"
                    },
                    {
                      "type": "problem",
                      "content": {
                        "display_name": "Multiple Choice with Hints and Feedback",
                        "problem_type": "multiplechoiceresponse",
                        "full_question_data": {
                          "multiplechoiceresponse": {
                            "p": "You can use this template as a guide to the simple editor markdown and OLX markup to use for multiple choice with hints and feedback problems. Edit this component to replace this template with your own assessment.",
                            "label": "Add the question text, or prompt, here. This text is required.",
                            "description": "You can add an optional tip or note related to the prompt like this.",
                            "choicegroup": {
                              "choice": [
                                {
                                  "choicehint": "You can specify optional feedback like this, which appears after this answer is submitted.",
                                  "#text": "an incorrect answer",
                                  "@_correct": false
                                },
                                {
                                  "#text": "the correct answer",
                                  "@_correct": true
                                },
                                {
                                  "choicehint": "You can specify optional feedback for none, a subset, or all of the answers.",
                                  "#text": "an incorrect answer",
                                  "@_correct": false
                                }
                              ],
                              "@_type": "MultipleChoice"
                            }
                          },
                          "demandhint": {
                            "hint": [
                              "You can add an optional hint like this. Problems that have a hint include a hint button, and this text appears the first time learners select the button.",
                              "If you add more than one hint, a different hint appears each time learners select the hint button."
                            ]
                          },
                          "@_display_name": "Multiple Choice with Hints and Feedback",
                          "@_markdown": "null"
                        }
                      },
                      "url_name": "d2794f24b05f4d7c9045fdb5088b92aa"
                    },
                    {
                      "type": "problem",
                      "content": {
                        "display_name": "Checkboxes with Hints and Feedback",
                        "problem_type": "choiceresponse",
                        "full_question_data": {
                          "choiceresponse": {
                            "p": "You can use this template as a guide to the simple editor markdown and OLX markup to use for checkboxes with hints and feedback problems. Edit this component to replace this template with your own assessment.",
                            "label": "Add the question text, or prompt, here. This text is required.",
                            "description": "You can add an optional tip or note related to the prompt like this.",
                            "checkboxgroup": {
                              "choice": [
                                {
                                  "choicehint": [
                                    {
                                      "#text": "You can specify optional feedback that appears after the learner selects and submits this answer.",
                                      "@_selected": true
                                    },
                                    {
                                      "#text": "You can specify optional feedback that appears after the learner clears and submits this answer.",
                                      "@_selected": false
                                    }
                                  ],
                                  "#text": "a correct answer",
                                  "@_correct": true
                                },
                                {
                                  "#text": "an incorrect answer",
                                  "@_correct": false
                                },
                                {
                                  "choicehint": [
                                    {
                                      "#text": "You can specify optional feedback for none, all, or a subset of the answers.",
                                      "@_selected": true
                                    },
                                    {
                                      "#text": "You can specify optional feedback for selected answers, cleared answers, or both.",
                                      "@_selected": false
                                    }
                                  ],
                                  "#text": "an incorrect answer",
                                  "@_correct": false
                                },
                                {
                                  "#text": "a correct answer",
                                  "@_correct": true
                                }
                              ],
                              "compoundhint": [
                                {
                                  "#text": "You can specify optional feedback for a combination of answers which appears after the specified set of answers is submitted.",
                                  "@_value": "A B D"
                                },
                                {
                                  "#text": "You can specify optional feedback for one, several, or all answer combinations.",
                                  "@_value": "A B C D"
                                }
                              ]
                            }
                          },
                          "demandhint": {
                            "hint": [
                              "You can add an optional hint like this. Problems that have a hint include a hint button, and this text appears the first time learners select the button.",
                              "If you add more than one hint, a different hint appears each time learners select the hint button."
                            ]
                          },
                          "@_display_name": "Checkboxes with Hints and Feedback",
                          "@_markdown": "null"
                        }
                      },
                      "url_name": "69df2097aaca40728b9c1a23b3438079"
                    }
                  ]
                },
                {
                  "type": "vertical",
                  "name": "Text Input Questions",
                  "children": [
                    {
                      "type": "problem",
                      "content": {
                        "display_name": "Numerical Input",
                        "problem_type": "numericalresponse",
                        "full_question_data": {
                          "numericalresponse": {
                            "p": "You can use this template as a guide to the simple editor markdown and OLX markup to use for numerical input problems. Edit this component to replace this template with your own assessment.",
                            "label": "Add the question text, or prompt, here. This text is required.",
                            "description": "You can add an optional tip or note related to the prompt like this.",
                            "responseparam": {
                              "@_type": "tolerance",
                              "@_default": 5
                            },
                            "formulaequationinput": "",
                            "@_answer": 100
                          },
                          "@_display_name": "Numerical Input",
                          "@_markdown": "null"
                        }
                      },
                      "url_name": "7cc1b1f6cf3c4bff8c04909d0be36f5f"
                    },
                    {
                      "type": "problem",
                      "content": {
                        "display_name": "Text Input",
                        "problem_type": "stringresponse",
                        "full_question_data": {
                          "stringresponse": {
                            "p": "You can use this template as a guide to the simple editor markdown and OLX markup to use for text input problems. Edit this component to replace this template with your own assessment.",
                            "label": "Add the question text, or prompt, here. This text is required.",
                            "description": "You can add an optional tip or note related to the prompt like this.",
                            "additional_answer": {
                              "@_answer": "optional acceptable variant of the correct answer"
                            },
                            "textline": {
                              "@_size": 20
                            },
                            "@_answer": "the correct answer",
                            "@_type": "ci"
                          },
                          "@_display_name": "Text Input",
                          "@_markdown": "null"
                        }
                      },
                      "url_name": "5925d940479642ab87bcbc6d97d975f0"
                    }
                  ]
                }
              ]
            },
            {
              "type": "sequential",
              "name": "Chapter 2 Sequential 2",
              "children": [
                {
                  "type": "vertical",
                  "name": "Video",
                  "children": [
                    {
                      "type": "video",
                      "content": {
                        "display_name": "Example Embedded Youtube Video",
                        "youtube_id": "X3IA65a8dMg"
                      },
                      "url_name": "7858e55f689f472caf7d6c3dbdd15e1c"
                    }
                  ]
                }
              ]
            },
            {
              "type": "sequential",
              "name": "Chapter 2 Sequential 3",
              "children": []
            }
          ]
        }
      ]
    }
  ]
}


describe('processCourseStructure (full tree)', () => {
  let tempDir;

  beforeEach(async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'course-test-'));
  });

  afterEach(async () => {
    await fs.remove(tempDir);
  });

  it('Render Markdown from Basic/Simple Course Tree', async () => {
    const results = await processCourseStructure(fullTree, tempDir);

    expect(results).toHaveLength(1);
    const result = results[0];
    const md = result.markdownContent;

    expect(md).toContain("Basic Course");
    expect(md).toContain("About");
    expect(md).toContain("About This Course");
    expect(md).toContain("Chapter 1");
    expect(md).toContain("Chapter 1 Sequential 1");
    expect(md).toContain("This is simple text");
    expect(md).toContain(`A [Link](https://www.google.com)`);
    expect(md).toContain("![UQ Ducks](/media/uq_duck_meeting.jpg)");
    expect(md).toContain("Chapter 1 Sequential 2");
    expect(md).toContain("<section>");
    expect(md).toContain("</section>");
    expect(md).toContain("Chapter 2");
    expect(md).toContain("Chapter 2 Sequential 1");
    expect(md).toContain("Chapter 2 Sequential 1");
    expect(md).toContain("- [[X]] a correct answer");
    expect(md).toContain("- [[ ]] an incorrect answer");
    expect(md).toContain("- [(X)] the correct answer");
    expect(md).toContain("- [( )] an incorrect answer");
    expect(md).toContain("[[the correct answer]]");
    expect(md).toContain("Chapter 2 Sequential 2");
    expect(md).toContain("Example Embedded Youtube Video");
    expect(md).toContain("X3IA65a8dMg");

    const fileExists = await fs.pathExists(result.markdownFile);
    expect(fileExists).toBe(true);

    const written = await fs.readFile(result.markdownFile, 'utf8');
    expect(written).toBe(md);
  });
});
