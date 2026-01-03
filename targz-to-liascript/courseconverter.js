//Import libraries
import fs from "fs-extra";
import path from "path";

//Import Reference Files
import {extractTarGz, getCourseCode} from "./extractTargz.js"
import {buildAllCoursesStructure} from './buildTree.js'
import {processCourseStructure} from './generateMarkdown.js'

/**
 * Extracts and converts Open edX courses from .tar.gz format to structured LiaScript markdown
 * Processes all courses from the argument 'inputcourses' to 'outputcourses'
 * @param {string} inputFolder - Folder containing .tar.gz courses
 * @param {string} outputFolder - Output folder where markdown output is stored
 * @returns {Promise<void>} Resolves when all courses have been processed
 */
async function convertOpenEdx(inputFolder, outputFolder) {
  const courseArchives = (await fs.readdir(inputFolder))
    .filter(file => file.endsWith(".tar.gz"));

  await courseArchives.reduce(
    (order, file) =>
      order.then(async () => {
        const archivePath = path.join(inputFolder, file);

        const extractDir = await extractTarGz(archivePath);

        const courseCode = await getCourseCode(extractDir);
        const outputDir = path.join(outputFolder, courseCode);
        await fs.ensureDir(outputDir);

        const tree = await buildAllCoursesStructure(extractDir);
        await processCourseStructure(tree, outputFolder);
      }),
    Promise.resolve() 
  );
}

// Validate correct input arguments
const inputArg = process.argv.slice(2);
if (inputArg.length !== 2) {
  console.error(
    "Missing Arguments. Correct structure is: node courseconverter.js <inputFolder> <outputFolder>"
  );
  process.exit(1);
}

// Start conversion code
convertOpenEdx(inputArg[0], inputArg[1]);

