
Description:
This script handles single .tar.gz files, the extraction of OLX files, mapping of directory structure and transformation to Lia Script Markdown. The generated LiaScript interface is based off the given Basic/Simple Course screenshots in which vertical names are not displayed, about section is within the Basic course title section and problem names are not displayed. 


How to run code:
Paste in console/terminal: node courseconverter.js inputcourses/ outputcourses
InputCourses Folder must be at the same level as the courseconverter.js and other .js files. 

Testcases:
The code handles only the extration of .tar.gz files, single or batch files but not zip files. 
e.g: node courseconverter.js inputcourses/outputcourses
It is assummed that the input file name, output folder name are correct.
