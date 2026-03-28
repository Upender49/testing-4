export const validateAssignmentDetails = ({ title, subject, category }) => {
    switch (true) {
        case !title:
            return "Assignment Title is required.";
        case title.length < 5 || title.length > 120:
            return "Title must be between 5 and 120 characters.";
        case !/^[a-zA-Z0-9\s\-|:]+$/.test(title):
            return "Title contains invalid characters. Only alphabets, numbers, spaces, -, |, and : are allowed.";
        case !subject:
            return "Please select a Subject.";
        case !category:
            return "Please select a Course Type / Category.";
        default:
            return null; // No errors
    }
};

export const validateTargetStudents = ({ course, batch, semester, branch, section }, assignedCount) => {
    const semNum = Number(semester);
    
    switch (true) {
        case !course:
            return "Please select a Course.";
        case !batch:
            return "Please select a Batch.";
        case !semester:
            return "Please select a Semester.";
        case semNum < 1 || semNum > 8:
            return "Semester must be between 1 and 8.";
        case !branch:
            return "Please select a Branch.";
        case !section:
            return "Please select a Section.";
        case assignedCount === 0:
            return "Please assign at least 1 student using the Assign Students button.";
        default:
            return null;
    }
};

export const validateSchedulingScoring = ({ start_date, end_date, marks }) => {
    const now = new Date();
    const start = start_date ? new Date(start_date) : null;
    const end = end_date ? new Date(end_date) : null;
    const marksNum = Number(marks);
    
    let hoursGap = 0;
    if (start && end) {
        hoursGap = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
    }

    switch (true) {
        case !start_date:
            return "Start Date & Time is required.";
        case !end_date:
            return "Due Date & Time is required.";
        case Boolean(start && start < now):
            return "Start Date cannot be in the past.";
        case Boolean(start && end && end <= start):
            return "Due Date must be after Start Date.";
        case Boolean(start && end && hoursGap < 12):
            return "Recommended minimum gap between Start Date and Due Date is 12 hours.";
        case !marks:
            return "Maximum Marks is required.";
        case isNaN(marksNum) || marksNum < 1 || marksNum > 1000:
            return "Maximum Marks must be a number between 1 and 1000.";
        default:
            return null;
    }
};

export const validateQuestionsAttachments = ({ instructions, file }) => {
    switch (true) {
        case Boolean(instructions && (instructions.length < 10 || instructions.length > 1000)):
            return "Instructions must be between 10 and 1000 characters.";
        case Boolean(instructions && /<[a-z][\s\S]*>/i.test(instructions)):
            return "HTML tags and scripts are not allowed in instructions.";
        case !file:
            return "Assignment Questions (PDF) is required.";
        case Boolean(file && file.type !== "application/pdf"):
            return "Only PDF format is allowed.";
        case Boolean(file && file.size < 1024):
            return "File size must be at least 1 KB.";
        case Boolean(file && file.size > 10 * 1024 * 1024):
            return "File size must not exceed 10 MB.";
        default:
            return null;
    }
};