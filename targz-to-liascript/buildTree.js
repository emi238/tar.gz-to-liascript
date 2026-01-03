import fs from 'fs-extra';
import path from 'path';
import { XMLParser } from 'fast-xml-parser';

//Configure XML Parser
const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  parseAttributeValue: true,
});

/**
 * FILTER HIDDEN FILES AND BUILD DIRECTORY MAP
 * Accesses OpenEdX course directory within an extracted root directory
 * Filters out hidden files and non-directories, then verifies each directory contains a 'course' subdirectory
 * @param {string} extractedRoot - Path to the root directory containing 'extractedInputCourses'
 * @returns {Promise<Array<{name: string, path: string}>>} Array of objects containing course directory names and paths * 
 */
export async function discoverCourseDirectories(extractedRoot) {
  const files = await fs.readdir(extractedRoot);
  
  return (await Promise.all(
    files
    //Filtering out hidden files starting with "."
      .filter(file => !file.startsWith('.'))
      .map(async (file) => {
        const fullPath = path.join(extractedRoot, file);
        const stat = await fs.stat(fullPath);

        if (stat.isDirectory()) {
        await fs.access(path.join(fullPath, 'course'));
        return { name: file, path: fullPath };
        }
      })
  ))
}


/**
 * BUILD TREE STRUCTURE OF OPENEDX COURSE
 * Processes course.xml, about sections, chapters, and nested childrens.
 * @param {string} courseDirPath: Path to 'extractedInputCourses'
 * @returns {Promise<Object>} Course Tree object with hierachy and ordering, OR returns error object.
 * @returns {Object.ok} boolean: Indicates if course was built successfully
 * @returns {Object.type} string: Type of node 
 * @returns {Object.error} string: Error message if build failed
 * @returns {Object.name} string: Course display_name
 * @returns {Object.courseCode} string: CourseCode
 * @returns {Object.urlName} string: Course url_name
 * @returns {Object.directory} string: Course directory name
 * @returns {Object.children} Array: Array of 'about' and 'chapter' nodes
 */
export async function buildCourseTree(courseDirPath) {
    const courseXmlPath = path.join(courseDirPath, 'course.xml');

    // Check if course.xml exists
    try {
      await fs.access(courseXmlPath);
    } catch {
      console.error(`Missing file: ${courseXmlPath}`);
      return {
        ok: false,
        type: "course",
        error: "Missing course.xml file"
      };
    }
    
    // Read and parse the course.xml file
    const courseRef = await readXml(courseXmlPath);
    const courseUrlName = courseRef.value.course["@_url_name"];
    const courseId = courseRef.value.course["@_course"];
    
    // Read course definition
    const courseDefPath = path.join(courseDirPath, 'course', `${courseUrlName}.xml`);
    const courseDef = await readXml(courseDefPath);
    
    // Process about
    const aboutSection = await buildAboutTree(courseDirPath);

    // Process chapters 
    const chapters = await Promise.all(
      courseDef.value.course.chapter.map(chapterRef =>
        buildChapterTree(courseDirPath, chapterRef['@_url_name'])
      )
    );
    
    return {
      type: 'course',
      name: courseDef.value.course['@_display_name'],
      courseCode: courseId,
      urlName: courseUrlName,
      directory: path.basename(courseDirPath),
      children: [aboutSection, ...chapters]
    };
}

/**
 * BUILDING ABOUT SECTION
 * Builds the about node by processing/reading HTML files in the 'about' folder
 * @param {string} courseDirPath: Path to 'extractedInputCourses'
 * @returns {Promise<Object>} About section tree object
 * @returns {Object.type} string: Type of node ('about')
 * @returns {Object.children} Array: Array of HTML content objects
 */
export async function buildAboutTree(courseDirPath) {
  const aboutDir = path.join(courseDirPath, 'about');
  
    // Check if about directory exists
    if (!fs.existsSync(aboutDir)) {
      return {
        type: 'about',
        children: []
      };
    }
    
    // Read all files in about directory
    const files = fs.readdirSync(aboutDir);
    const htmlFiles = files.filter(file => file.endsWith('.html'));
    
    const aboutChildren = await Promise.all(
      htmlFiles.map(async (file) => {
        const filePath = path.join(aboutDir, file);
        const content = await fs.promises.readFile(filePath, 'utf-8');
        const urlName = path.basename(file, '.html');
        
        return {
          type: 'html',
          content: content,
          url_name: urlName
        };
      })
    );
    
    return {
      type: 'about',
      children: aboutChildren
    };
}

/**
 * BUILDING CHAPTER SECTION
 * CHAPTER -> SEQUENTIAL
 * Builds a chapter tree structure by processing/parsing chapter XML files to readXML
 * @param {string} courseDirPath: Path to 'extractedInputCourses'
 * @param {string} chapterUrlName: url_name identifier for each chapter
 * @returns {Promise<Object>} Chapter tree object
 * @returns {Object.type} string: Type of node ('chapter')
 * @returns {Object.name} string: Chapter display_name
 * @returns {Object.children} Array: Array of sequential nodes/Chapter's children
 */
export async function buildChapterTree(courseDirPath, chapterUrlName) {
  const chapterXml = await readXml(
    path.join(courseDirPath, 'chapter', `${chapterUrlName}.xml`)
  );

  const chapterData = chapterXml.value.chapter;

  const sequentialsRaw = chapterData.sequential || [];
  const sequentialsArr = Array.isArray(sequentialsRaw) ? sequentialsRaw : [sequentialsRaw];

  const sequentials = await Promise.all(
    sequentialsArr.map(seqRef =>
      buildSequentialTree(courseDirPath, seqRef['@_url_name'])
    )
  );

  const result = {
    type: 'chapter',
    name: chapterData['@_display_name'],
    children: sequentials
  };
  return result;
}

/**
 * BUILD SEQUENTIAL SECTION
 * SEQUENTIAL -> VERTICAL
 * Builds a sequential tree structure by processing/parsing sequential XML files to readXML
 * @param {string} courseDirPath: Path to 'extractedInputCourses'
 * @param {string} sequentialUrlName: name_identifier for each sequential
 * @returns {Promise<Object>}: Sequential tree object
 * @returns {Object.type} string: Type of node ('sequential')
 * @returns {Object.name} string: Sequential display_name
 * @returns {Object.children} Array: Array of vertical nodes/Sequential's children
 */
export async function buildSequentialTree(courseDirPath, sequentialUrlName) {
  const sequentialXml = await readXml(
    path.join(courseDirPath, 'sequential', `${sequentialUrlName}.xml`)
  );

  const sequentialData = sequentialXml.value.sequential;

  const verticalsRaw = sequentialData.vertical || [];
  const verticalsArr = Array.isArray(verticalsRaw) ? verticalsRaw : [verticalsRaw];

  const verticals = await Promise.all(
    verticalsArr.map(vertRef =>
      buildVerticalTree(courseDirPath, vertRef['@_url_name'])
    )
  );

  const result = {
    type: 'sequential',
    name: sequentialData['@_display_name'],
    children: verticals
  };

  return result;
}

/**
 * BUILD VERTICAL SECTION
 * Builds a vertical tree structure by processing vertical XML files via buildContentItem function to individually handle children types
 * @param {string} courseDirPath: Path to 'extractedInputCourses'
 * @param {string} verticalUrlName: url_name identifier for each vertical
 * @returns {Promise<Object>}: Vertical tree object
 * @returns {Object.type} string: Type of node ('vertical')
 * @returns {Object.name} string: Vertical display_name
 * @returns {Object.children} Array: Array of content items (html, problem, video)
 */
export async function buildVerticalTree(courseDirPath, verticalUrlName) {
  const verticalXml = await readXml(
    path.join(courseDirPath, 'vertical', `${verticalUrlName}.xml`)
  );

  const verticalData = verticalXml.value.vertical;

  // Content tags to process
  const contentTags = ['html', 'problem', 'video'];

  // Build all content items recursively
  const contentItems = await Promise.all(
    contentTags.flatMap(tagName => {
      let items = verticalData[tagName] || [];
      if (!Array.isArray(items)) items = [items]; 
      return items.map(item =>
        buildContentItem(courseDirPath, tagName, item['@_url_name'])
      );
    })
  );

  const result = {
    type: 'vertical',
    name: verticalData['@_display_name'],
    children: contentItems.filter(item => item !== null)
  };

  return result;
}

/**
 * Builds a content item switch for html, problem, or video in verticals by processing its specific handlers whether it is XML or HTML file
 * @param {string} courseDirPath: Path to 'extractedInputCourses'
 * @param {string} contentType: Type of content ('html', 'problem', 'video')
 * @param {string} contentUrlName: url_name identifier for each vertical children
 * @returns {Promise<Object|null>}: Content item object or null if unsupported
 * @returns {Object.type} string: Type of content
 * @returns {Object.content} Object: Parsed content data
 * @returns {Object.url_name} string: Content url_name for video
 */
export async function buildContentItem(courseDirPath, contentType, contentUrlName) {
    let contentPath;
    let content;

    switch (contentType) {
      case 'html':
        contentPath = path.join(courseDirPath, 'html', `${contentUrlName}.html`);
        content = await parseHtmlContent(contentPath);
        break;
        
      case 'problem':
        contentPath = path.join(courseDirPath, 'problem', `${contentUrlName}.xml`);
        const problemXml = await readXml(contentPath);
        content = await parseProblemContent(problemXml, contentPath);
        break;
        
      case 'video':
        contentPath = path.join(courseDirPath, 'video', `${contentUrlName}.xml`);
        const videoXml = await readXml(contentPath);
        content = parseVideoContent(videoXml);
        break;
        
      default:
        console.warn(`Not supported content type: ${contentType}`);
        return null;
    }

    return {
      type: contentType,
      content: content, 
      url_name: contentUrlName
    };
}

//CONTENT TYPE HANDLERS FOR HTML, PROBLEM, VIDEO
/**
 * Parses HTML content from a filepath
 * @param {string} filePath: Path to the HTML file
 * @returns {Promise<string>}: Raw HTML content
 */
export async function parseHtmlContent(filePath) {
  const htmlContent = await fs.readFile(filePath, 'utf-8');
  return htmlContent;
}

/**
 * Parses 'problem' types in XML
 * @param {Object} problemXml: Parsed problem XML object
 * @returns {Promise<Object>}: Parsed problem data object
 * @returns {Object.display_name} string: Problem display_name
 * @returns {Object.problem_type} string: Type of problem
 * @returns {Object.full_question_data} Object: Full problem data structure
 */
export async function parseProblemContent(problemXml) {
  const problemData = problemXml.value.problem;
  
  return {
    display_name: problemData['@_display_name'],
    problem_type: Object.keys(problemData).find(key => key.endsWith('response')),
    full_question_data: problemData,
  };
}

/**
 * Parses 'video' type in XML
 * @param {Object} videoXml: Parsed video XML object
 * @returns {Object}: Parsed video data
 * @returns {Object.display_name} string: Video display_name
 * @returns {Object.youtube_id} string: YouTube video link identifier
 */
export function parseVideoContent(videoXml) {
  return {
    display_name: videoXml.value.video['@_display_name'],
    youtube_id: videoXml.value.video['@_youtube_id_1_0'],
  };
}


/**
 * PARSING XML
 * Reads and parses an XML file with malformed XML error handling
 * @param {string} filePath: Path to the XML file
 * @returns {Promise<Object>}: Parse result object
 * @returns {boolean} ok: Indicates parsing was successful
 * @returns {Object|null} value: Parsed XML object or null otherwise
 * @returns {string|null} error: Error message
 */
export async function readXml(filePath) {
  try {
    const txt = await fs.readFile(filePath, "utf8");
    let parsed;

    try {
      parsed = parser.parse(txt);
    } catch (parseErr) {
      console.error(`Malformed XML in file: ${filePath}`);
      console.error(parseErr.message);
      return {
        ok: false,
        value: null,
        error: "Malformed XML"
      };
    }

    return {
      ok: true,
      value: parsed
    };

  } catch (fsErr) {
    console.error(`Failed to read file at: ${filePath}`);
    console.error(fsErr.message);
    return {
      ok: false,
      value: null,
      error: "File Unread Error"
    };
  }
}

/**
 * Renames image files in a media folder to replace spaces and commas with underscores to refernce html properly
 * @param {string} mediaFolderPath: Path to media folder
 * @returns {Promise<void>}
 */
export async function renameImgFilename(mediaFolderPath) {
  const images = await fs.readdir(mediaFolderPath);
  
  const renameImg = images.map(async (img) => {
    if (img.includes(' ')) {
      const styled = img
      .replace(/ /g, '_')        
      .replace(/,/g, '_');   
    const oldPathname = path.join(mediaFolderPath, img);
    const newPathname = path.join(mediaFolderPath, styled);
    
    await fs.rename(oldPathname, newPathname);
    }
  });
    await Promise.all(renameImg);
}

/**
 * Processes all courses in 'ExtractedInputFolder' and builds the complete structure by sequence
 * Copies static assets to media folders and renames image files to match html image paths
 * @param {string} extractedRootPath: Path to 'extractedInputCourses'
 * @returns {Promise<Object>}: Complete course tree structure object
 * @returns {Object.source} string: Source root path
 * @returns {Object.courses} Array: Array of course tree objects with children
 */
export async function buildAllCoursesStructure(extractedRootPath) {
    // Discover all course directories
    const courseDirs = await discoverCourseDirectories(extractedRootPath);
    // Process each course
    const courses = await Promise.all(
      courseDirs.map(async (courseDir) => {
        const result = await buildCourseTree(courseDir.path);
    
        // Copy static to media for this course
        const staticFolderPath = path.join(courseDir.path, 'static');
        const mediaFolderPath = path.join("outputcourses", result.courseCode, 'media');
        
        await fs.copy(staticFolderPath, mediaFolderPath);

        await renameImgFilename(mediaFolderPath);

        return result;
      })
    );
    
    return {
      source: extractedRootPath,
      courses: courses,
    };
}
