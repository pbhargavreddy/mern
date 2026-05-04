export const createNote = (req,res)=> {
    res.send("you created a notes")
};

export function fetchAllNotes(req,res){
    res.send("you fetched 10 notes")
};
export function deleteNote(req,res){
    res.send("you Deleted a note")
};
export function updateNote(req,res){
    res.send("you fetched updated notes")
};
