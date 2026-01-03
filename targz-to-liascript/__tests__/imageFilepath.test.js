import fs from 'fs-extra';
import path from 'path';
import os from 'os';
import { renameImgFilename } from '../buildTree.js'; 

describe('If Image Path Replaced Correctly', () => {
  let tempDir;

  beforeEach(async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'media-test-'));
    await fs.writeFile(path.join(tempDir, 'my image,one.png'), 'fake1');
    await fs.writeFile(path.join(tempDir, 'another image two.jpg'), 'fake2');
    await fs.writeFile(path.join(tempDir, 'clean-file.png'), 'fake3');
  });

  afterEach(async () => {
    await fs.remove(tempDir);
  });

  it('Update " " and "," to "_"', async () => {
    await renameImgFilename(tempDir);

    const files = await fs.readdir(tempDir);

    expect(files).toEqual(
      expect.arrayContaining([
        'my_image_one.png',
        'another_image_two.jpg',
        'clean-file.png',
      ])
    );
    files.forEach(f => {
      expect(f).not.toMatch(/[ ,]/);
    });
  });
});
