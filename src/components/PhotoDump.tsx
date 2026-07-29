import { useRef, useState } from 'react'
import './PhotoDump.css'


interface photo {
  id:string, 
  url: string
}

interface Folder {
  id : string, 
  name: string, 
  emoji: string,
  photos: photo[]
}
const FOLDERS_LIST: Folder[] = [
  { id: 'paris', name: 'Paris', emoji: '🗼', photos: [] },
  { id: 'tokyo', name: 'Tokyo', emoji: '🗾', photos: [] },
  { id: 'beach-trip', name: 'Beach Trip', emoji: '🏖️', photos: [] },
  { id: 'road-trip', name: 'Road Trip', emoji: '🚗', photos: [] },
]

// This one's fine as-is: it's a "dumb" component that just displays ONE
// folder and reports clicks upward via the onClick prop. It doesn't need to
// know about state at all — that's the parent's job. Good instinct keeping
// it this simple.
const Folder = ({ folder, onClick }: { folder: Folder; onClick: (folderId: string) => void }) => {
  return (
    <div className="folder" onClick={() => onClick(folder.id)}>
      <span> {folder.emoji} </span>
      <span> {folder.name} </span>
    </div>
  )
}
const PhotoDump = () => {
  const [folders, setFolders] = useState(FOLDERS_LIST)
  const [selectedFolder, setSelectedFolder] = useState<Folder | null> (null)
  
  const handleClick = (folderId: string) => {
  // handle folder click logic here
  }

  return (
    <>

    
    {folders.map((folder) => (
      <Folder key={folder.id} folder={folder} onClick={handleClick} />
    ))}
    <div></div>

    {/* add icon when in the grid */}
    <div>
        {/* TODO: "add folder" button — decide what triggers it (a form? a
            prompt()? an input?), then append a new folder object to `folders`
            state. Since state should be treated as immutable, that looks like
            setFolders([...folders, newFolder]) rather than folders.push(...). */}
          {/* <button onClick > +add </button>
          setFolders([ ...folders, { id: crypto.randomUUID(), name: 'New Folder', emoji: '📁', photos: [] } ]) */}

    </div>
    {/* TODO (the actual "single folder page"): this is the part you asked
        about. The idea: only show this section when a folder is selected.
        1. Guard the whole block on state:
             {selectedFolderId && ( ...this div... )}
        2. Inside, look up the matching folder object:
             const openFolder = folders.find((f) => f.id === selectedFolderId)
        3. Render openFolder.photos with .map(), same list+key pattern as
           the folder grid above.
        4. You'll probably also want a "back to grid" control that calls
           setSelectedFolderId(null). */}
    {/* photo's grid inside the folder */}
    <div>
      {/* TODO: openFolder.photos.map((photo) => <img key={photo.id} src={photo.url} />) */}
      <div>

      </div>
      {/* TODO (upload / drop zone): a bare <input type="file"> stores its
          selection internally and does nothing on its own — you need an
          onChange handler to actually read the chosen file(s) and get them
          into state:
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (!file) return
                const url = URL.createObjectURL(file) // temporary local preview URL
                // then update `folders` state: find the open folder and
                // append { id: crypto.randomUUID(), url } to its photos array,
                // remembering to copy the arrays/objects you touch instead of
                // mutating them directly.
              }}
            />
          "Drop zone" (drag-and-drop instead of clicking to browse) is a step
          up from this — it needs onDragOver + onDrop handlers reading
          e.dataTransfer.files. Get the click-to-upload version working first. */}
      <div>
        <input type="file" accept="image/*" />
      </div>
    </div>




    </>

  )
}
export default PhotoDump;
