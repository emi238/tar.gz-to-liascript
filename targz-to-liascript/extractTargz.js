import fs from "fs-extra";
import path from "path";
import * as tar from "tar";
import { XMLParser } from "fast-xml-parser";
const settings = {
  ignoreAttributes: false,
  alwaysCreateTextNode: true,
  attributeNamePrefix: "@_",
};

// Test in console: node courseconverter.js inputcourses/ outputcourses

/**
 * Extracts a .tar.gz file to a specified directory
 * @param {string} targzPath: Path of the .tar.gz file to extract
 * @returns {Promise<string>}: Promise that returns to the path of the extracted folder
 */
export async function extractTarGz(targzPath) {
    const courseName = path.basename(targzPath, ".tar.gz");
    const extractedFolder = path.join("extractedinputcourses", courseName);
    //extractedinputcourses/courseName
    await fs.ensureDir(extractedFolder);

    await tar.extract({
    file: targzPath,
    cwd: extractedFolder,
    });

    return extractedFolder;
}

/**
 * Extracts the course code from course.xml in the extracted folder
 * @param {string} extractedFolder: Path to the folder containing extracted course files
 * @returns {Promise<string>}: Promise that returns to the course code
 * @see {@link https://github.com/NaturalIntelligence/fast-xml-parser/blob/HEAD/docs/v4/2.XMLparseOptions.md} 
 * Usage: Code inspired to learn how to use XMLParser
 */
export async function getCourseCode(extractedFolder) {
  const courseXmlPath = path.join(extractedFolder, "course", "course.xml");
  const xmlContent = await fs.readFile(courseXmlPath);
  const parser = new XMLParser(settings);
  const parsed = parser.parse(xmlContent);

  //Extract course code
  const courseCode = parsed.course["@_course"];
  return courseCode;
}
