/**
 * Define the Course and Assignment concepts using the constructor functions
 */

// ASSIGNMENT
function Assignment(title, dueDate) { // when using functions, constructor is the main function and sub functions are created with "prototype"
    // set variables for easy use in printAssignment function
    this.title = title;
    this.dueDate = dueDate;

    // display data to console ("prototype" keyword used to create a function within the prototype which in this case is the Assignment function)
    Assignment.prototype.printAssignment = function() {
        console.log('   Title: ' + this.title + ' | Due Date: ' + this.dueDate);
    }
}

// COURSE
function Course(courseName, instructor, creditHours, assignments) { // as seen in assignment, the Course function is the constructor and the courseInfo function is the sub function ("prototype" keyword used)
    // set variables from constructor to within the function for courseInfo to use
    this.courseName = courseName;
    this.instructor = instructor;
    this.creditHours = creditHours;
    this.assignments = assignments;

    // display data to console ("prototype" keyword used again in the same way as seen in Assignment.prototype.printAssignment)
    Course.prototype.courseInfo = function() {
        console.log('Course: ' + this.courseName + 
                ' | Instructor: ' + this.instructor + 
                ' | Credit Hours: ' + this.creditHours);
        console.log('Assignments >>>');
    for (let a of this.assignments) // using a for loop to print out the assignments and their information
        a.printAssignment();
    }
}
// create the objects using the constructor functions
let a1 = new Assignment('Project Proposal', 'Jan 15');
let a2 = new Assignment('Midterm Report', 'Feb 20');
let a3 = new Assignment('Final Report', 'Mar 30');
let a4 = new Assignment('Presentation', 'Apr 10');


let c1 = new Course('Software Engineering', 'Dr. Pepper', 3, [a1, a2]);
let c2 = new Course('Data Science', 'Dr. Evil', 6, [a3, a4]);;

c1.courseInfo();
c2.courseInfo();

